import { LadderProgram, IOTable, LadderElement } from './types';

export class PLCEngine {
  private ioTable: IOTable;
  private program: LadderProgram;
  private scanCount: number = 0;
  private running: boolean = false;
  private scanIntervalMs: number = 10;
  private timer: NodeJS.Timeout | null = null;
  private listeners: Map<string, Function[]> = new Map();

  constructor(program: LadderProgram) {
    this.program = program;
    this.scanIntervalMs = program.config.scanTimeMs || 10;
    this.ioTable = {
      inputs: {},
      outputs: {},
      relays: {},
      timers: {}
    };
  }

  public updateProgram(program: LadderProgram) {
    this.program = program;
  }

  // Phase 1: Read Inputs
  private readInputs(physicalInputs: Record<string, boolean>): void {
    // Only update inputs that are provided
    for (const [key, value] of Object.entries(physicalInputs)) {
      this.ioTable.inputs[key] = value;
    }
  }

  // Phase 2: Execute Program
  private executeProgram(): void {
    this.evaluateLogic();
    this.scanCount++;
  }

  // Phase 3: Update Outputs
  private updateOutputs(): void {
    this.emit('io_table_updated', { ...this.ioTable });
  }

  public startScan(getPhysicalInputs: () => Record<string, boolean>): void {
    if (this.running) return;
    this.running = true;
    
    // reset timers
    for (const key in this.ioTable.timers) {
       this.ioTable.timers[key] = {
           ...this.ioTable.timers[key],
           accumulator: 0,
           done: false,
           enable: false
       }
    }

    this.timer = setInterval(() => {
      this.readInputs(getPhysicalInputs());
      this.executeProgram();
      this.updateOutputs();
    }, this.scanIntervalMs);
  }

  public stopScan(): void {
    this.running = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    
    // reset outputs, relays when stopped
    this.ioTable.outputs = {};
    this.ioTable.relays = {};
    this.emit('io_table_updated', { ...this.ioTable });
  }

  private evaluateLogic() {
    const rows = this.program.config.gridRows;
    const cols = this.program.config.gridCols;
    const grid = this.program.grid;
    
    // powerFlow[r][c] represents power at the LEFT edge of cell (r, c)
    const powerFlow = Array(rows).fill(null).map(() => Array(cols).fill(false));
    const stack: { r: number, c: number }[] = [];
    
    // Left power rail: column 0 is always powered
    for (let r = 0; r < rows; r++) {
       powerFlow[r][0] = true;
       stack.push({ r, c: 0 });
    }
    
    while (stack.length > 0) {
      const { r, c } = stack.pop()!;
      
      // 1. Flow through element to the Right
      const cell = grid[r][c];
      if (cell.element) {
         const flows = this.evaluateElement(cell.element);
         if (flows && c + 1 < cols && !powerFlow[r][c + 1]) {
            powerFlow[r][c + 1] = true;
            stack.push({ r, c: c + 1 });
         }
      }
      
      // 2. Flow Down through wireDown
      if (cell.wireDown && r + 1 < rows && !powerFlow[r + 1][c]) {
         powerFlow[r + 1][c] = true;
         stack.push({ r: r + 1, c });
      }
      
      // 3. Flow Up through wireDown from the cell above
      if (r > 0 && grid[r - 1][c].wireDown && !powerFlow[r - 1][c]) {
         powerFlow[r - 1][c] = true;
         stack.push({ r: r - 1, c });
      }
    }
    
    // Evaluate coils based on the power at their left edge
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
         const el = grid[r][c].element;
         if (el && (el.type === 'OUTPUT_COIL' || el.type === 'SET_COIL' || el.type === 'RESET_COIL' || el.type === 'TON_COIL')) {
            const isPowered = powerFlow[r][c];
            this.applyOutput(el, isPowered);
         }
      }
    }
    
    this.emit('power_flow_updated', powerFlow);
  }

  private evaluateElement(element: LadderElement): boolean {
    switch (element.type) {
      case 'NO_CONTACT':
        return this.getTagValue(element.tag) === true;
      case 'NC_CONTACT':
        return this.getTagValue(element.tag) === false;
      case 'TON_CONTACT':
        return this.ioTable.timers[element.tag]?.done ?? false;
      case 'WIRE':
        return true;
      default:
        return true; // Coils pass power through them
    }
  }

  private applyOutput(output: LadderElement, powerFlow: boolean): void {
    switch (output.type) {
      case 'OUTPUT_COIL':
        this.setTagValue(output.tag, powerFlow);
        break;
      case 'SET_COIL':
        if (powerFlow) this.setTagValue(output.tag, true);
        break;
      case 'RESET_COIL':
        if (powerFlow) this.setTagValue(output.tag, false);
        break;
      case 'TON_COIL':
        this.handleTON(output.tag, powerFlow, output.presetTime || 0);
        break;
    }
  }

  private handleTON(tag: string, enable: boolean, preset: number): void {
    const timer = this.ioTable.timers[tag] ?? { enable: false, done: false, preset, accumulator: 0, type: 'TON' };
    
    if (enable) {
      if (!timer.enable) {
        timer.accumulator = 0;
      }
      timer.enable = true;
      timer.accumulator += this.scanIntervalMs;
      timer.done = timer.accumulator >= timer.preset;
    } else {
      timer.enable = false;
      timer.done = false;
      timer.accumulator = 0;
    }
    
    this.ioTable.timers[tag] = timer;
  }

  private getTagValue(tag: string): boolean {
    if (tag.startsWith('X')) return this.ioTable.inputs[tag] ?? false;
    if (tag.startsWith('Y')) return this.ioTable.outputs[tag] ?? false;
    if (tag.startsWith('M')) return this.ioTable.relays[tag] ?? false;
    if (tag.startsWith('T')) return this.ioTable.timers[tag]?.done ?? false;
    return false;
  }

  private setTagValue(tag: string, value: boolean): void {
    if (tag.startsWith('Y')) this.ioTable.outputs[tag] = value;
    if (tag.startsWith('M')) this.ioTable.relays[tag] = value;
  }

  public getIOTable(): IOTable {
    return JSON.parse(JSON.stringify(this.ioTable));
  }

  public forceInput(tag: string, value: boolean) {
     this.ioTable.inputs[tag] = value;
  }

  public on(event: string, listener: Function): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event)!.push(listener);
  }

  private emit(event: string, data: any): void {
    this.listeners.get(event)?.forEach(l => l(data));
  }
}
