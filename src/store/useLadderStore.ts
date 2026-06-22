import { create } from 'zustand';
import { IOTable, LadderElement, LadderProgram, Position, GridCell, ElementType } from '@/lib/plc/types';
import { PLCEngine } from '@/lib/plc/PLCEngine';
import { PLCChallenge, challenges } from '@/lib/plc/challenges';
import { ChallengeValidationResult, runChallengeTests } from '@/lib/plc/testRunner';

export interface LadderStore {
  program: LadderProgram;
  ioTable: IOTable;
  simulationRunning: boolean;
  engine: PLCEngine | null;
  powerFlow: boolean[][];
  
  // Challenge System
  currentChallenge: PLCChallenge | null;
  testResults: ChallengeValidationResult | null;
  selectChallenge: (challengeId: string | null) => void;
  runChallengeValidation: () => void;
  resetChallenge: () => void;
  
  // Actions
  initEngine: () => void;
  startSimulation: () => void;
  stopSimulation: () => void;
  forceInput: (tag: string, value: boolean) => void;
  addElement: (position: Position, element: Omit<LadderElement, 'id'>) => void;
  deleteElement: (position: Position) => void;
  toggleWire: (row: number, col: number) => void;
  updatePowerFlow: (powerFlow: boolean[][]) => void;
  
  // Row Management & Load
  selectedRows: number[];
  toggleRowSelection: (rowIndex: number, multi: boolean) => void;
  clearSelection: () => void;
  addRow: () => void;
  deleteSelectedRows: () => void;
  moveSelectedRows: (direction: 'up' | 'down') => void;
  loadProgram: (program: LadderProgram) => void;
  
  // Custom Tags
  inputTags: string[];
  outputTags: string[];
  addInputTag: (tag: string) => void;
  addOutputTag: (tag: string) => void;

  // Parameter Modal
  parameterModal: {
    isOpen: boolean;
    mode: 'create' | 'edit';
    elementType: ElementType | null;
    position: Position | null;
    tag: string;
    presetTime?: number;
  };
  openParameterModal: (mode: 'create' | 'edit', elementType: ElementType, position: Position, tag: string, presetTime?: number) => void;
  closeParameterModal: () => void;
}

const defaultGridRows = 10;
const defaultGridCols = 14;

const defaultGrid: GridCell[][] = Array(defaultGridRows).fill(null).map(() => 
  Array(defaultGridCols).fill(null).map(() => ({ element: null, wireDown: false }))
);

const defaultProgram: LadderProgram = {
  version: '2.0',
  config: {
    maxInputs: 16,
    maxOutputs: 16,
    maxRelays: 32,
    maxTimers: 16,
    scanTimeMs: 100,
    gridRows: defaultGridRows,
    gridCols: defaultGridCols
  },
  grid: defaultGrid
};

export const useLadderStore = create<LadderStore>((set, get) => ({
  program: defaultProgram,
  ioTable: { inputs: {}, outputs: {}, relays: {}, timers: {} },
  simulationRunning: false,
  engine: null,
  powerFlow: Array(defaultGridRows).fill(null).map(() => Array(defaultGridCols).fill(false)),

  selectedRows: [],

  currentChallenge: null,
  testResults: null,

  selectChallenge: (challengeId) => {
    const challenge = challenges.find(c => c.id === challengeId) || null;
    const rows = defaultGridRows;
    const cols = defaultGridCols;
    const cleanGrid = Array(rows).fill(null).map(() => 
      Array(cols).fill(null).map(() => ({ element: null, wireDown: false }))
    );

    const cleanProgram: LadderProgram = challenge?.initialProgram || {
      version: '2.0',
      config: {
        maxInputs: 16,
        maxOutputs: 16,
        maxRelays: 32,
        maxTimers: 16,
        scanTimeMs: 100,
        gridRows: rows,
        gridCols: cols
      },
      grid: cleanGrid
    };

    set({
      currentChallenge: challenge,
      testResults: null,
      program: cleanProgram,
      inputTags: challenge ? challenge.ioConfig.inputs.map(i => i.tag) : ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'],
      outputTags: challenge ? challenge.ioConfig.outputs.map(o => o.tag) : ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],
      selectedRows: [],
      simulationRunning: false,
      powerFlow: Array(rows).fill(null).map(() => Array(cols).fill(false))
    });

    get().initEngine();
  },

  runChallengeValidation: () => {
    const { program, currentChallenge } = get();
    if (!currentChallenge) return;
    const results = runChallengeTests(program, currentChallenge);
    set({ testResults: results });
  },

  resetChallenge: () => {
    const { currentChallenge } = get();
    if (currentChallenge) {
      get().selectChallenge(currentChallenge.id);
    }
  },

  inputTags: ['X0', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7'],
  outputTags: ['Y0', 'Y1', 'Y2', 'Y3', 'Y4', 'Y5', 'Y6', 'Y7'],

  addInputTag: (tag) => {
    const formatted = tag.toUpperCase().trim();
    if (!formatted) return;
    set((state) => {
      if (state.inputTags.includes(formatted)) return state;
      return { inputTags: [...state.inputTags, formatted] };
    });
  },

  addOutputTag: (tag) => {
    const formatted = tag.toUpperCase().trim();
    if (!formatted) return;
    set((state) => {
      if (state.outputTags.includes(formatted)) return state;
      return { outputTags: [...state.outputTags, formatted] };
    });
  },

  parameterModal: {
    isOpen: false,
    mode: 'create',
    elementType: null,
    position: null,
    tag: '',
    presetTime: undefined
  },

  openParameterModal: (mode, elementType, position, tag, presetTime) => {
    set({
      parameterModal: {
        isOpen: true,
        mode,
        elementType,
        position,
        tag,
        presetTime
      }
    });
  },

  closeParameterModal: () => {
    set((state) => ({
      parameterModal: {
        ...state.parameterModal,
        isOpen: false
      }
    }));
  },

  initEngine: () => {
    const { program, engine: currentEngine } = get();
    if (currentEngine) {
      currentEngine.stopScan();
    }
    const newEngine = new PLCEngine(program);
    newEngine.on('io_table_updated', (ioTable: IOTable) => {
      set({ ioTable });
    });
    newEngine.on('power_flow_updated', (powerFlow: boolean[][]) => {
      set({ powerFlow });
    });
    set({ engine: newEngine });
  },

  startSimulation: () => {
    const { engine, ioTable } = get();
    if (engine) {
      engine.startScan(() => get().ioTable.inputs);
      set({ simulationRunning: true });
    }
  },

  stopSimulation: () => {
    const { engine, program } = get();
    if (engine) {
      engine.stopScan();
      set({ 
         simulationRunning: false, 
         ioTable: { inputs: get().ioTable.inputs, outputs: {}, relays: {}, timers: {} },
         powerFlow: Array(program.config.gridRows).fill(null).map(() => Array(program.config.gridCols).fill(false))
      });
    }
  },

  forceInput: (tag: string, value: boolean) => {
    set((state) => {
      const newInputs = { ...state.ioTable.inputs, [tag]: value };
      if (state.engine && state.simulationRunning) {
         state.engine.forceInput(tag, value);
      }
      return { ioTable: { ...state.ioTable, inputs: newInputs } };
    });
  },

  addElement: (position, elementDef) => {
    set((state) => {
      const newGrid = state.program.grid.map(row => [...row]);
      
      newGrid[position.row][position.col] = {
        ...newGrid[position.row][position.col],
        element: {
          ...elementDef,
          id: `el-${Date.now()}`
        }
      };
      
      // Auto-fill horizontal wires to the left if a COIL is placed
      if (elementDef.type.includes('COIL')) {
         for (let c = position.col - 1; c >= 0; c--) {
            if (newGrid[position.row][c].element) {
               break; // Stop if there's already an element
            }
            newGrid[position.row][c] = {
               ...newGrid[position.row][c],
               element: {
                  id: `el-auto-${Date.now()}-${c}`,
                  type: 'WIRE',
                  tag: 'WIRE',
                  position: { row: position.row, col: c }
               }
            };
         }
      }
      
      const newProgram = { ...state.program, grid: newGrid };
      if (state.engine && !state.simulationRunning) {
         state.engine.updateProgram(newProgram);
      }
      
      return { program: newProgram };
    });
  },

  deleteElement: (position) => {
     set((state) => {
        const newGrid = state.program.grid.map(row => [...row]);
        newGrid[position.row][position.col] = { 
           ...newGrid[position.row][position.col], 
           element: null 
        };
        
        const newProgram = { ...state.program, grid: newGrid };
        if (state.engine && !state.simulationRunning) {
           state.engine.updateProgram(newProgram);
        }
        
        return { program: newProgram };
     });
  },
  
  toggleWire: (row, col) => {
     set((state) => {
        const newGrid = state.program.grid.map(r => [...r]);
        newGrid[row][col] = { ...newGrid[row][col], wireDown: !newGrid[row][col].wireDown };
        
        const newProgram = { ...state.program, grid: newGrid };
        if (state.engine && !state.simulationRunning) {
           state.engine.updateProgram(newProgram);
        }
        
        return { program: newProgram };
     });
  },
  
  updatePowerFlow: (powerFlow) => set({ powerFlow }),

  // Row Management & Load Actions
  toggleRowSelection: (rowIndex, multi) => {
    set((state) => {
      let newSelection = [...state.selectedRows];
      if (multi) {
        if (newSelection.includes(rowIndex)) {
          newSelection = newSelection.filter(r => r !== rowIndex);
        } else {
          newSelection.push(rowIndex);
        }
      } else {
        if (newSelection.length === 1 && newSelection[0] === rowIndex) {
          newSelection = [];
        } else {
          newSelection = [rowIndex];
        }
      }
      return { selectedRows: newSelection };
    });
  },

  clearSelection: () => set({ selectedRows: [] }),

  addRow: () => {
    set((state) => {
      const newGrid = state.program.grid.map(row => [...row]);
      const newRow = Array(state.program.config.gridCols).fill(null).map(() => ({ element: null, wireDown: false }));
      newGrid.push(newRow);

      const newConfig = { ...state.program.config, gridRows: state.program.config.gridRows + 1 };
      const newProgram = { ...state.program, config: newConfig, grid: newGrid };

      const newPowerFlow = state.powerFlow.map(row => [...row]);
      newPowerFlow.push(Array(state.program.config.gridCols).fill(false));

      if (state.engine && !state.simulationRunning) {
        state.engine.updateProgram(newProgram);
      }

      return { program: newProgram, powerFlow: newPowerFlow };
    });
  },

  deleteSelectedRows: () => {
    set((state) => {
      if (state.selectedRows.length === 0) return state;
      
      const rowsToDelete = new Set(state.selectedRows);
      const newGrid = state.program.grid.filter((_, index) => !rowsToDelete.has(index));
      
      // Update element positions inside the grid
      newGrid.forEach((row, rowIndex) => {
         row.forEach((cell, colIndex) => {
            if (cell.element) {
               cell.element.position = { row: rowIndex, col: colIndex };
            }
         });
      });

      const newConfig = { ...state.program.config, gridRows: newGrid.length };
      const newProgram = { ...state.program, config: newConfig, grid: newGrid };

      const newPowerFlow = state.powerFlow.filter((_, index) => !rowsToDelete.has(index));

      if (state.engine && !state.simulationRunning) {
        state.engine.updateProgram(newProgram);
      }

      return { program: newProgram, powerFlow: newPowerFlow, selectedRows: [] };
    });
  },

  moveSelectedRows: (direction) => {
    set((state) => {
      if (state.selectedRows.length === 0) return state;

      const newGrid = state.program.grid.map(row => [...row]);
      const newSelection = [...state.selectedRows];

      // Sort selection based on direction to prevent overriding
      newSelection.sort((a, b) => direction === 'up' ? a - b : b - a);

      for (let i = 0; i < newSelection.length; i++) {
        const rowIndex = newSelection[i];
        const targetIndex = direction === 'up' ? rowIndex - 1 : rowIndex + 1;

        // Skip if out of bounds
        if (targetIndex < 0 || targetIndex >= newGrid.length) continue;
        
        // Skip if the target is also in the selection and moving in the same direction
        // (Wait, if it's contiguous, sorting handles it correctly if we swap carefully)
        // Actually, just swapping adjacent works if we process in the right order
        const temp = newGrid[targetIndex];
        newGrid[targetIndex] = newGrid[rowIndex];
        newGrid[rowIndex] = temp;

        newSelection[i] = targetIndex;
      }

      // Update element positions
      newGrid.forEach((row, rowIndex) => {
         row.forEach((cell, colIndex) => {
            if (cell.element) {
               cell.element.position = { row: rowIndex, col: colIndex };
            }
         });
      });

      const newProgram = { ...state.program, grid: newGrid };
      
      // We don't need to manually move powerFlow, because if it's not running, it's all false anyway
      // If it is running, wait, we can't edit while running.
      
      if (state.engine && !state.simulationRunning) {
        state.engine.updateProgram(newProgram);
      }

      return { program: newProgram, selectedRows: newSelection };
    });
  },

  loadProgram: (program) => {
    set((state) => {
      // Create new powerFlow array based on loaded grid dimensions
      const newPowerFlow = Array(program.config.gridRows).fill(null).map(() => Array(program.config.gridCols).fill(false));
      
      if (state.engine) {
         state.engine.stopScan();
      }
      
      return { 
         program, 
         powerFlow: newPowerFlow,
         selectedRows: [],
         simulationRunning: false,
         ioTable: { inputs: {}, outputs: {}, relays: {}, timers: {} }
      };
    });
    // Need to re-init engine after state is set
    get().initEngine();
  }
}));
