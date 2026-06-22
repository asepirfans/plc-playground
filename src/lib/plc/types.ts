export type ElementType = 
  | 'NO_CONTACT'     // Normally Open Contact ┤ ├
  | 'NC_CONTACT'     // Normally Closed Contact ┤/├
  | 'OUTPUT_COIL'    // Output Coil ( )
  | 'SET_COIL'       // Set Coil (S)
  | 'RESET_COIL'     // Reset Coil (R)
  | 'TON_COIL'       // Timer On-Delay coil
  | 'TON_CONTACT'    // Timer done contact
  | 'WIRE';          // Horizontal Wire ───

export interface Position {
  row: number;       // Row in the grid
  col: number;       // Column in the grid
}

export interface LadderElement {
  id: string;              
  type: ElementType;
  tag: string;       // Memory tag (e.g., X0, Y0, M1, T0)
  position: Position;
  // timer-specific props
  presetTime?: number;
  label?: string;
}

export interface GridCell {
  element: LadderElement | null;
  wireDown?: boolean; // Connects the left edge of this cell to the left edge of the cell below
}

export interface PLCConfig {
  maxInputs: number;
  maxOutputs: number;
  maxRelays: number;
  maxTimers: number;
  scanTimeMs: number;
  gridRows: number;
  gridCols: number;
}

export interface LadderProgram {
  version: string;
  config: PLCConfig;
  grid: GridCell[][];
}

export interface Timer {
  enable: boolean;
  done: boolean;
  preset: number;      
  accumulator: number;
  type: 'TON'; // simplified for MVP
}

export interface IOTable {
  inputs: Record<string, boolean>;    // X0, X1, ... 
  outputs: Record<string, boolean>;   // Y0, Y1, ... 
  relays: Record<string, boolean>;    // M0, M1, ... 
  timers: Record<string, Timer>;      // T0, T1, ... 
}
