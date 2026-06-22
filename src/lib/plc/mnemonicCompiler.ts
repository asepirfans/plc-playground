import { LadderProgram, LadderElement } from './types';

export type PlcDialect = 'mitsubishi' | 'omron' | 'kglwin';

export function compileToMnemonic(program: LadderProgram, dialect: PlcDialect = 'mitsubishi'): string {
  const { grid, config } = program;
  const rows = config.gridRows;
  const cols = config.gridCols;

  let outputLines: string[] = [];
  
  const brandNames = {
    mitsubishi: 'Mitsubishi (GX Developer / Works)',
    omron: 'Omron (CX-Programmer)',
    kglwin: 'LS IS (KGL-WIN)'
  };

  outputLines.push(`; PLC PROGRAM MNEMONIC GENERATED`);
  outputLines.push(`; Target PLC: ${brandNames[dialect]}`);
  outputLines.push(`; Columns: ${cols}, Rows: ${rows}`);
  outputLines.push(``);

  // Helper to get mnemonic instruction name
  const getContactMnemonic = (type: string, isFirst: boolean): string => {
    if (dialect === 'omron') {
      if (isFirst) {
        return type === 'NC_CONTACT' ? 'LD NOT' : 'LD';
      } else {
        return type === 'NC_CONTACT' ? 'AND NOT' : 'AND';
      }
    } else if (dialect === 'kglwin') {
      if (isFirst) {
        return type === 'NC_CONTACT' ? 'LOADN' : 'LOAD';
      } else {
        return type === 'NC_CONTACT' ? 'ANDN' : 'AND';
      }
    } else { // mitsubishi
      if (isFirst) {
        return type === 'NC_CONTACT' ? 'LDI' : 'LD';
      } else {
        return type === 'NC_CONTACT' ? 'ANI' : 'AND';
      }
    }
  };

  const getOrMnemonic = (type: string): string => {
    if (dialect === 'omron') {
      return type === 'NC_CONTACT' ? 'OR NOT' : 'OR';
    } else if (dialect === 'kglwin') {
      return type === 'NC_CONTACT' ? 'ORN' : 'OR';
    } else { // mitsubishi
      return type === 'NC_CONTACT' ? 'ORI' : 'OR';
    }
  };

  const getCoilMnemonic = (element: LadderElement): string => {
    // Format tag name/number to match dialect address prefix if possible
    // (e.g. Omron uses 0.00, Mitsubishi X000, KGL-WIN P000, but we can keep the user tag as is)
    const tag = element.tag;

    switch (element.type) {
      case 'OUTPUT_COIL':
        return `OUT ${tag}`;
      case 'SET_COIL':
        return `SET ${tag}`;
      case 'RESET_COIL':
        return dialect === 'omron' ? `RSET ${tag}` : `RST ${tag}`;
      case 'TON_COIL': {
        const ms = element.presetTime || 0;
        const val100ms = Math.round(ms / 100);
        if (dialect === 'omron') {
          // Omron format: TIM <tag_number> #<value>
          // strip 'T' from tag if it starts with T
          const tNum = tag.replace(/^T/, '').padStart(4, '0');
          return `TIM ${tNum} #${val100ms}`;
        } else if (dialect === 'kglwin') {
          return `TON ${tag} ${val100ms}`;
        } else { // mitsubishi
          return `OUT ${tag} K${val100ms}`;
        }
      }
      default:
        return `OUT ${tag}`;
    }
  };

  // We will compile rung by rung
  const processedRows = new Set<number>();

  for (let r = 0; r < rows; r++) {
    if (processedRows.has(r)) continue;

    // Find all rows that are connected via wireDown
    const connectedRows: number[] = [r];
    let checkIndex = 0;
    while (checkIndex < connectedRows.length) {
      const currRow = connectedRows[checkIndex];
      // Check wireDown from current row
      for (let c = 0; c < cols; c++) {
        if (grid[currRow]?.[c]?.wireDown) {
          if (!connectedRows.includes(currRow + 1) && currRow + 1 < rows) {
            connectedRows.push(currRow + 1);
          }
        }
      }
      // Check wireDown from row above
      if (currRow > 0) {
        for (let c = 0; c < cols; c++) {
          if (grid[currRow - 1]?.[c]?.wireDown) {
            if (!connectedRows.includes(currRow - 1)) {
              connectedRows.push(currRow - 1);
            }
          }
        }
      }
      checkIndex++;
    }

    // Sort connected rows so we process top-to-bottom
    connectedRows.sort((a, b) => a - b);
    connectedRows.forEach(row => processedRows.add(row));

    outputLines.push(`; --- RUNG ${r.toString().padStart(2, '0')} ---`);

    if (connectedRows.length === 1) {
      // Simple rung without parallel branches
      const rowGrid = grid[r];
      let isFirst = true;
      let rungsText: string[] = [];

      for (let c = 0; c < cols; c++) {
        const cell = rowGrid[c];
        if (!cell || !cell.element) continue;

        if (cell.element.type === 'WIRE') continue;

        if (cell.element.type.includes('CONTACT')) {
          const op = getContactMnemonic(cell.element.type, isFirst);
          rungsText.push(`${op} ${cell.element.tag}`);
          isFirst = false;
        } else if (cell.element.type.includes('COIL')) {
          rungsText.push(getCoilMnemonic(cell.element));
        }
      }

      if (rungsText.length > 0) {
        rungsText.forEach(line => outputLines.push(line));
      } else {
        outputLines.push(`NOP`);
      }
    } else {
      // Parallel branches exist in this connected group of rows
      outputLines.push(`; [Parallel Branch Group: Rows ${connectedRows.join(', ')}]`);

      // Let's find contacts at each column across these rows
      let firstColElement = true;
      
      for (let c = 0; c < cols; c++) {
        // Find all elements in this column
        const columnElements: { row: number; element: LadderElement }[] = [];
        let hasWireDown = false;

        connectedRows.forEach(row => {
          const cell = grid[row]?.[c];
          if (cell?.element && cell.element.type !== 'WIRE') {
            columnElements.push({ row, element: cell.element });
          }
          if (cell?.wireDown) {
            hasWireDown = true;
          }
        });

        if (columnElements.length === 0) continue;

        // If there are multiple elements in the same column, or they are connected vertically, they are ORed
        if (columnElements.length > 1 || hasWireDown) {
          const contacts = columnElements.filter(item => item.element.type.includes('CONTACT'));
          const coils = columnElements.filter(item => item.element.type.includes('COIL'));

          if (contacts.length > 0) {
            contacts.forEach((item, idx) => {
              const op = idx === 0 
                ? getContactMnemonic(item.element.type, firstColElement)
                : getOrMnemonic(item.element.type);
              outputLines.push(`${op} ${item.element.tag}`);
            });
            firstColElement = false;
          }

          if (coils.length > 0) {
            coils.forEach(item => {
              outputLines.push(getCoilMnemonic(item.element));
            });
          }
        } else {
          // Just a single element in this column
          const item = columnElements[0];
          if (item.element.type.includes('CONTACT')) {
            const op = getContactMnemonic(item.element.type, firstColElement);
            outputLines.push(`${op} ${item.element.tag}`);
            firstColElement = false;
          } else if (item.element.type.includes('COIL')) {
            outputLines.push(getCoilMnemonic(item.element));
          }
        }
      }
    }
    outputLines.push(``);
  }

  outputLines.push(`END`);
  return outputLines.join('\n');
}
