
---

# 15. Detailed Feature Specifications

## 15.1 Ladder Editor — Detailed Specification

### 15.1.1 Editor Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│ TOOLBAR: [Save] [Run] [Stop] [Reset] [Undo] [Redo] [Zoom+] [Zoom-]  │
├────────────┬─────────────────────────────────────┬───────────────────┤
│ ELEMENT    │                                     │  PROPERTIES       │
│ PALETTE    │         LADDER CANVAS               │  PANEL            │
│            │                                     │                   │
│ ─ Contacts ─│  ══ Power Rail L ══════════════ R  │  Selected: T0     │
│ [  NO  ]   │                                     │  Type: TON        │
│ [ /NC/ ]   │  Rung 0:  ┤X0├──────────┤X1├──(Y0)│  Preset: 50 (×10ms│
│            │                                     │  Accum: 0         │
│ ─ Coils  ─ │  Rung 1:  ┤X2├──[T0]──────────(M0)│  Tag: T0          │
│ [ (Y) ]    │                                     │                   │
│ [ (S) ]    │  Rung 2:  ┤M0├──────────────────(Y1│  ─ I/O Monitor ─  │
│ [ (R) ]    │                                     │  X0: ON  X1: OFF  │
│            │                                     │  Y0: ON  Y1: OFF  │
│ ─ Timers ─ │  + Add Rung                         │  M0: ON  T0: 0/50 │
│ [ TON  ]   │                                     │                   │
│ [ TOF  ]   │                                     │                   │
│ [ TP   ]   │                                     │                   │
│            │                                     │                   │
│ ─ Counters-│                                     │                   │
│ [ CTU  ]   │                                     │                   │
│ [ CTD  ]   │                                     │                   │
└────────────┴─────────────────────────────────────┴───────────────────┘
│ STATUS: ● Simulating  Scan: 23ms  Cycle: 1,247  Errors: 0           │
└──────────────────────────────────────────────────────────────────────┘
```

### 15.1.2 Element Palette Specification

**Contact Elements:**
```typescript
interface ContactElement {
  type: 'NO_CONTACT' | 'NC_CONTACT';
  tag: string;          // e.g., "X0", "M5", "T0"
  position: { row: number; col: number };
  displaySymbol: '┤  ├' | '┤/├';
}
```

**Coil Elements:**
```typescript
interface CoilElement {
  type: 'OUTPUT_COIL' | 'SET_COIL' | 'RESET_COIL';
  tag: string;          // e.g., "Y0", "M0"
  position: { row: number; col: number };
  displaySymbol: '( )' | '(S)' | '(R)';
}
```

**Timer Elements:**
```typescript
interface TimerElement {
  type: 'TON' | 'TOF' | 'TP';
  tag: string;          // e.g., "T0"
  preset: number;       // in timer units (×10ms for Mitsubishi-style)
  accumulator: number;  // runtime value
  position: { row: number; col: number };
}
```

**Counter Elements:**
```typescript
interface CounterElement {
  type: 'CTU' | 'CTD' | 'CTUD';
  tag: string;          // e.g., "C0"
  preset: number;
  accumulator: number;
  position: { row: number; col: number };
}
```

### 15.1.3 Canvas Architecture

The Ladder Editor uses a **grid-based canvas** implemented with React and SVG:

- **Grid unit:** 80px × 60px per cell
- **Rung height:** 60px
- **Max elements per rung:** 8 (extendable)
- **Max rungs:** 256 (configurable per exercise)
- **Rendering engine:** SVG with React-managed state
- **Interaction model:** Drag from palette → snap to grid → connect automatically

```
Grid coordinate system:
(0,0) = top-left of canvas (after power rail)
Columns: element positions 0–7
Rows: rung numbers 0–255
Branches: handled via split/merge connectors
```

### 15.1.4 Branch (Parallel) Logic

```
Rung with OR logic (parallel branch):

  ┤X0├─────────────────────────(Y0)
  │                            │
  ├─┤X1├─┤M0├─────────────────┤

Represented in JSON as:
{
  "rung": 0,
  "branches": [
    [{"type":"NO_CONTACT","tag":"X0"}],
    [{"type":"NO_CONTACT","tag":"X1"}, {"type":"NO_CONTACT","tag":"M0"}]
  ],
  "output": {"type":"OUTPUT_COIL","tag":"Y0"}
}
```

---

# 16. Ladder Editor Architecture

## 16.1 Architecture Overview

```
┌──────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js)                    │
│                                                          │
│  ┌──────────────────┐     ┌─────────────────────────┐   │
│  │   Ladder Editor  │     │   PLC Simulator (WASM)  │   │
│  │   (React + SVG)  │────▶│   or JS Engine          │   │
│  └──────────────────┘     └─────────────────────────┘   │
│           │                         │                    │
│           ▼                         ▼                    │
│  ┌──────────────────┐     ┌─────────────────────────┐   │
│  │  Ladder State    │     │   I/O State Store        │   │
│  │  (Zustand)       │     │   (Zustand)              │   │
│  └──────────────────┘     └─────────────────────────┘   │
│           │                         │                    │
│           ▼                         ▼                    │
│  ┌─────────────────────────────────────────────────┐    │
│  │              Factory Simulation Layer            │    │
│  │              (Canvas + RAF loop)                 │    │
│  └─────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────┘
                          │
              Ladder JSON via HTTP
                          │
┌──────────────────────────────────────────────────────────┐
│                    BACKEND (NestJS)                      │
│                                                          │
│  ┌──────────────────┐     ┌─────────────────────────┐   │
│  │  Auto-Grading    │     │   AI Tutor Service       │   │
│  │  Engine          │     │   (OpenAI API)           │   │
│  └──────────────────┘     └─────────────────────────┘   │
│           │                                              │
│           ▼                                              │
│  ┌─────────────────────────────────────────────────┐    │
│  │                   PLC Engine (Node.js)           │    │
│  │   Runs server-side for grading (deterministic)   │    │
│  └─────────────────────────────────────────────────┘    │
└──────────────────────────────────────────────────────────┘
```

## 16.2 Ladder Editor State Management

```typescript
// Zustand store for Ladder Editor
interface LadderEditorState {
  // Program structure
  rungs: Rung[];
  metadata: ProgramMetadata;
  
  // Editor state
  selectedElement: ElementRef | null;
  clipboard: LadderElement[];
  isDirty: boolean;
  
  // History (undo/redo)
  history: LadderSnapshot[];
  historyIndex: number;
  
  // Actions
  addRung: (afterIndex: number) => void;
  deleteRung: (index: number) => void;
  addElement: (rungIndex: number, position: Position, element: LadderElement) => void;
  deleteElement: (ref: ElementRef) => void;
  updateElement: (ref: ElementRef, updates: Partial<LadderElement>) => void;
  moveElement: (from: ElementRef, to: Position) => void;
  addBranch: (rungIndex: number, branchStart: number, branchEnd: number) => void;
  selectElement: (ref: ElementRef | null) => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
  exportJSON: () => LadderProgram;
  importJSON: (program: LadderProgram) => void;
}
```

## 16.3 Drag & Drop Implementation

```typescript
// Using @dnd-kit/core for drag-and-drop
// Palette items are DragOverlay sources
// Canvas grid cells are drop targets

interface DragData {
  type: 'PALETTE_ITEM' | 'CANVAS_ELEMENT';
  elementType: LadderElementType;
  elementRef?: ElementRef; // For existing element moves
}

interface DropData {
  type: 'CANVAS_CELL';
  rungIndex: number;
  position: number;
}

// Validation before drop:
const isValidDrop = (drag: DragData, drop: DropData, state: LadderEditorState): boolean => {
  // Check if cell is already occupied
  // Check if element type is allowed at this position
  // Check if output coil is in last position only
  // Check branch constraints
  return true;
};
```

---

# 17. PLC Engine Design & Scan Cycle

## 17.1 PLC Engine Overview

The PLC Engine is the core simulation component. It must faithfully reproduce the behavior of a real PLC scan cycle. The engine runs both:

1. **Client-side (JavaScript)** — for real-time visual simulation in the browser
2. **Server-side (Node.js)** — for deterministic auto-grading

## 17.2 Scan Cycle Implementation

```typescript
// PLCEngine.ts

export interface IOTable {
  inputs: Record<string, boolean>;    // X0, X1, ... X255
  outputs: Record<string, boolean>;   // Y0, Y1, ... Y255
  relays: Record<string, boolean>;    // M0, M1, ... M8191
  timers: Record<string, Timer>;      // T0, T1, ... T255
  counters: Record<string, Counter>;  // C0, C1, ... C255
  registers: Record<string, number>;  // D0, D1, ... D8191
}

interface Timer {
  enable: boolean;
  done: boolean;
  preset: number;      // in scan cycles (or ms based on resolution)
  accumulator: number;
  type: 'TON' | 'TOF' | 'TP';
}

interface Counter {
  count: number;
  preset: number;
  done: boolean;
  type: 'CTU' | 'CTD' | 'CTUD';
  lastCU: boolean; // For edge detection
  lastCD: boolean;
}

export class PLCEngine {
  private ioTable: IOTable;
  private program: LadderProgram;
  private scanCount: number = 0;
  private running: boolean = false;
  private scanIntervalMs: number = 10; // Default 10ms scan
  private timer: NodeJS.Timeout | null = null;
  
  constructor(program: LadderProgram) {
    this.program = program;
    this.ioTable = this.initIOTable();
  }
  
  // Phase 1: Read Inputs (copy physical inputs to input image register)
  private readInputs(physicalInputs: Record<string, boolean>): void {
    Object.assign(this.ioTable.inputs, physicalInputs);
  }
  
  // Phase 2: Execute Program (evaluate all rungs sequentially)
  private executeProgram(): void {
    for (const rung of this.program.rungs) {
      this.evaluateRung(rung);
    }
    this.updateTimers();
    this.scanCount++;
  }
  
  // Phase 3: Update Outputs (copy output image to physical outputs)
  private updateOutputs(): void {
    // Outputs updated — trigger UI update and factory simulation
    this.emit('outputs_updated', this.ioTable.outputs);
    this.emit('io_table_updated', this.ioTable);
  }
  
  // Main scan cycle
  public startScan(physicalInputs: () => Record<string, boolean>): void {
    this.running = true;
    this.timer = setInterval(() => {
      this.readInputs(physicalInputs());
      this.executeProgram();
      this.updateOutputs();
    }, this.scanIntervalMs);
  }
  
  public stopScan(): void {
    this.running = false;
    if (this.timer) clearInterval(this.timer);
  }
  
  // Evaluate a single rung
  private evaluateRung(rung: Rung): void {
    const powerFlow = this.evaluateBranches(rung.branches);
    if (rung.output) {
      this.applyOutput(rung.output, powerFlow);
    }
  }
  
  // Evaluate parallel branches (OR logic)
  private evaluateBranches(branches: Branch[]): boolean {
    return branches.some(branch => this.evaluateBranch(branch));
  }
  
  // Evaluate series elements in a branch (AND logic)
  private evaluateBranch(branch: LadderElement[]): boolean {
    return branch.every(element => this.evaluateElement(element));
  }
  
  // Evaluate individual element
  private evaluateElement(element: LadderElement): boolean {
    switch (element.type) {
      case 'NO_CONTACT':
        return this.getTagValue(element.tag) === true;
      
      case 'NC_CONTACT':
        return this.getTagValue(element.tag) === false;
      
      case 'TON_CONTACT':
        return this.ioTable.timers[element.tag]?.done ?? false;
      
      case 'CTU_CONTACT':
        return this.ioTable.counters[element.tag]?.done ?? false;
      
      case 'CMP_GT':
        const val1 = this.getRegisterValue(element.source1);
        const val2 = element.constant ?? this.getRegisterValue(element.source2!);
        return val1 > val2;
      
      // ... other element types
      default:
        return false;
    }
  }
  
  // Apply output coil result
  private applyOutput(output: OutputElement, powerFlow: boolean): void {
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
        this.handleTON(output.tag, powerFlow);
        break;
      
      case 'CTU_COIL':
        this.handleCTU(output.tag, powerFlow);
        break;
      
      case 'MOV_INSTRUCTION':
        if (powerFlow) {
          const value = this.getRegisterValue(output.source!);
          this.setRegisterValue(output.destination!, value);
        }
        break;
    }
  }
  
  // Timer logic: TON (Timer On Delay)
  private handleTON(tag: string, enable: boolean): void {
    const timer = this.ioTable.timers[tag] ?? { enable: false, done: false, preset: 0, accumulator: 0, type: 'TON' };
    
    if (enable) {
      if (!timer.enable) {
        // Rising edge — start timing
        timer.accumulator = 0;
      }
      timer.enable = true;
      timer.accumulator += this.scanIntervalMs;
      timer.done = timer.accumulator >= timer.preset;
    } else {
      // De-energized — reset timer
      timer.enable = false;
      timer.done = false;
      timer.accumulator = 0;
    }
    
    this.ioTable.timers[tag] = timer;
  }
  
  // Counter logic: CTU (Count Up)
  private handleCTU(tag: string, countUp: boolean): void {
    const counter = this.ioTable.counters[tag] ?? { count: 0, preset: 0, done: false, type: 'CTU', lastCU: false, lastCD: false };
    
    // Rising edge detection
    const risingEdge = countUp && !counter.lastCU;
    if (risingEdge) {
      counter.count++;
      counter.done = counter.count >= counter.preset;
    }
    
    counter.lastCU = countUp;
    this.ioTable.counters[tag] = counter;
  }
  
  // Helper methods
  private getTagValue(tag: string): boolean {
    if (tag.startsWith('X')) return this.ioTable.inputs[tag] ?? false;
    if (tag.startsWith('Y')) return this.ioTable.outputs[tag] ?? false;
    if (tag.startsWith('M')) return this.ioTable.relays[tag] ?? false;
    if (tag.startsWith('T')) return this.ioTable.timers[tag]?.done ?? false;
    if (tag.startsWith('C')) return this.ioTable.counters[tag]?.done ?? false;
    return false;
  }
  
  private setTagValue(tag: string, value: boolean): void {
    if (tag.startsWith('Y')) this.ioTable.outputs[tag] = value;
    if (tag.startsWith('M')) this.ioTable.relays[tag] = value;
  }
  
  private getRegisterValue(tag: string): number {
    return this.ioTable.registers[tag] ?? 0;
  }
  
  private setRegisterValue(tag: string, value: number): void {
    this.ioTable.registers[tag] = value;
  }
  
  // Export current state for grading
  public getIOTable(): IOTable {
    return JSON.parse(JSON.stringify(this.ioTable));
  }
  
  // Event emitter for UI updates
  private listeners: Map<string, Function[]> = new Map();
  
  public on(event: string, listener: Function): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event)!.push(listener);
  }
  
  private emit(event: string, data: any): void {
    this.listeners.get(event)?.forEach(l => l(data));
  }
}
```

## 17.3 PLC Scan Cycle Diagram

```mermaid
sequenceDiagram
    participant UI as Browser UI
    participant ENG as PLC Engine
    participant IO as I/O Table
    participant FACT as Factory Sim

    loop Every Scan Cycle (default 10ms)
        UI->>ENG: Physical input states
        
        rect rgb(200, 230, 200)
            Note over ENG,IO: Phase 1: Read Inputs
            ENG->>IO: Copy physical inputs → Input Image Register
        end
        
        rect rgb(200, 200, 230)
            Note over ENG,IO: Phase 2: Execute Program
            loop For each Rung
                ENG->>IO: Read element values
                ENG->>ENG: Evaluate logic (AND/OR)
                ENG->>IO: Write output coil values
                ENG->>IO: Update timer accumulators
                ENG->>IO: Update counter values
            end
        end
        
        rect rgb(230, 200, 200)
            Note over ENG,IO: Phase 3: Update Outputs
            ENG->>IO: Copy Output Image → Physical Outputs
            ENG->>UI: Broadcast I/O state update
            ENG->>FACT: Update factory component states
        end
        
        UI->>UI: Re-render ladder (power flow visualization)
        FACT->>FACT: Animate components
    end
```

---

# 18. Ladder JSON Schema

## 18.1 Complete Schema Definition

```typescript
// Types
type ElementType = 
  | 'NO_CONTACT'     // Normally Open Contact ┤ ├
  | 'NC_CONTACT'     // Normally Closed Contact ┤/├
  | 'OUTPUT_COIL'    // Output Coil ( )
  | 'SET_COIL'       // Set Coil (S)
  | 'RESET_COIL'     // Reset Coil (R)
  | 'TON_COIL'       // Timer On-Delay coil
  | 'TOF_COIL'       // Timer Off-Delay coil
  | 'TP_COIL'        // Timer Pulse coil
  | 'TON_CONTACT'    // Timer contact (T.DN)
  | 'CTU_COIL'       // Count Up coil
  | 'CTD_COIL'       // Count Down coil
  | 'CTUD_COIL'      // Count Up/Down
  | 'CTU_CONTACT'    // Counter done contact
  | 'MOV'            // Move instruction
  | 'ADD'            // Add instruction
  | 'SUB'            // Subtract instruction
  | 'MUL'            // Multiply instruction
  | 'DIV'            // Divide instruction
  | 'CMP_EQ'         // Compare Equal
  | 'CMP_NE'         // Compare Not Equal
  | 'CMP_GT'         // Compare Greater Than
  | 'CMP_LT'         // Compare Less Than
  | 'CMP_GE'         // Compare Greater or Equal
  | 'CMP_LE';        // Compare Less or Equal

interface Position {
  col: number;       // Column (0–7)
  branchRow: number; // Branch row (0 = main, 1+ = parallel branches)
}

interface LadderElement {
  id: string;              // UUID
  type: ElementType;
  tag: string;             // Variable tag (X0, Y1, M5, T0, C2, D100)
  position: Position;
  
  // For timers
  preset?: number;         // Timer preset (in ms)
  timeBase?: 10 | 100 | 1000; // Timer resolution (10ms, 100ms, 1s)
  
  // For counters
  counterPreset?: number;  // Counter preset
  
  // For math/comparison blocks
  source1?: string;        // First source operand (tag or constant)
  source2?: string;        // Second source operand (tag or constant)
  destination?: string;    // Destination register tag
  constant?: number;       // Constant value for comparison
  
  // Display label override
  label?: string;
}

interface Branch {
  id: string;
  elements: LadderElement[];  // Series elements in this branch
}

interface Rung {
  id: string;
  index: number;
  comment?: string;          // Rung comment/label
  branches: Branch[];        // Parallel branches (OR logic)
  output?: LadderElement;    // Output element (rightmost)
  enabled: boolean;          // Can be disabled for debugging
}

interface LadderProgram {
  version: '1.0';
  metadata: {
    name: string;
    description?: string;
    author?: string;
    createdAt: string;       // ISO 8601
    updatedAt: string;
    tags: string[];
    brand?: 'generic' | 'mitsubishi' | 'siemens' | 'omron' | 'delta';
  };
  config: {
    maxInputs: number;       // Max X addresses (default 256)
    maxOutputs: number;      // Max Y addresses (default 256)
    maxRelays: number;       // Max M addresses (default 8192)
    maxTimers: number;       // Max T addresses (default 256)
    maxCounters: number;     // Max C addresses (default 256)
    maxRegisters: number;    // Max D addresses (default 8192)
    scanTimeMs: number;      // Scan cycle time in ms
  };
  rungs: Rung[];
}
```

## 18.2 Example Ladder JSON

```json
{
  "version": "1.0",
  "metadata": {
    "name": "Simple Start-Stop Circuit",
    "description": "Basic motor start-stop with seal-in contact",
    "author": "user_abc123",
    "createdAt": "2026-06-01T10:00:00Z",
    "updatedAt": "2026-06-01T10:30:00Z",
    "tags": ["basic", "start-stop", "motor"],
    "brand": "generic"
  },
  "config": {
    "maxInputs": 256,
    "maxOutputs": 256,
    "maxRelays": 512,
    "maxTimers": 64,
    "maxCounters": 32,
    "maxRegisters": 256,
    "scanTimeMs": 10
  },
  "rungs": [
    {
      "id": "rung-001",
      "index": 0,
      "comment": "Start-Stop Motor Control",
      "branches": [
        {
          "id": "branch-001-0",
          "elements": [
            {
              "id": "elem-001",
              "type": "NO_CONTACT",
              "tag": "X0",
              "position": { "col": 0, "branchRow": 0 },
              "label": "START"
            }
          ]
        },
        {
          "id": "branch-001-1",
          "elements": [
            {
              "id": "elem-002",
              "type": "NO_CONTACT",
              "tag": "Y0",
              "position": { "col": 0, "branchRow": 1 },
              "label": "SEAL-IN"
            }
          ]
        }
      ],
      "output": {
        "id": "elem-003",
        "type": "OUTPUT_COIL",
        "tag": "Y0",
        "position": { "col": 2, "branchRow": 0 },
        "label": "MOTOR"
      },
      "enabled": true
    },
    {
      "id": "rung-002",
      "index": 1,
      "comment": "Stop Button (NC - breaks circuit when pressed)",
      "branches": [
        {
          "id": "branch-002-0",
          "elements": [
            {
              "id": "elem-004",
              "type": "NC_CONTACT",
              "tag": "X1",
              "position": { "col": 0, "branchRow": 0 },
              "label": "STOP"
            },
            {
              "id": "elem-005",
              "type": "NO_CONTACT",
              "tag": "Y0",
              "position": { "col": 1, "branchRow": 0 },
              "label": "MOTOR FB"
            }
          ]
        }
      ],
      "output": {
        "id": "elem-006",
        "type": "OUTPUT_COIL",
        "tag": "Y0",
        "position": { "col": 2, "branchRow": 0 },
        "label": "MOTOR"
      },
      "enabled": true
    },
    {
      "id": "rung-003",
      "index": 2,
      "comment": "Run timer when motor on",
      "branches": [
        {
          "id": "branch-003-0",
          "elements": [
            {
              "id": "elem-007",
              "type": "NO_CONTACT",
              "tag": "Y0",
              "position": { "col": 0, "branchRow": 0 },
              "label": "MOTOR"
            }
          ]
        }
      ],
      "output": {
        "id": "elem-008",
        "type": "TON_COIL",
        "tag": "T0",
        "position": { "col": 1, "branchRow": 0 },
        "preset": 5000,
        "timeBase": 10,
        "label": "RUN TIMER (5s)"
      },
      "enabled": true
    }
  ]
}
```

---

# 19. State Management Architecture

## 19.1 Frontend State Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Global State (Zustand)                │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────┐  │
│  │  AuthStore   │  │  UserStore   │  │ NotifStore    │  │
│  │  - user      │  │  - profile   │  │ - toasts      │  │
│  │  - session   │  │  - stats     │  │ - unread      │  │
│  │  - role      │  │  - prefs     │  └───────────────┘  │
│  └─────────────┘  └─────────────┘                      │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐  ┌───────────────┐  │
│  │LadderStore   │  │ SimStore     │  │ ExerciseStore │  │
│  │ - rungs      │  │ - ioTable   │  │ - current     │  │
│  │ - selected   │  │ - running   │  │ - attempts    │  │
│  │ - history    │  │ - speed     │  │ - hints       │  │
│  └─────────────┘  └─────────────┘  └───────────────┘  │
│                                                         │
│  ┌─────────────┐  ┌─────────────┐                      │
│  │GamifyStore   │  │ FactoryStore │                     │
│  │ - xp         │  │ - scene      │                     │
│  │ - streak     │  │ - components │                     │
│  │ - level      │  │ - connections│                     │
│  └─────────────┘  └─────────────┘                      │
└─────────────────────────────────────────────────────────┘

Server State (TanStack Query / SWR):
- Course data, exercise lists
- User progress, leaderboard
- Community posts
- All cached + stale-while-revalidate
```

## 19.2 Zustand Store Definitions

```typescript
// stores/ladderStore.ts
import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { temporal } from 'zundo'; // For undo/redo

interface LadderStore {
  rungs: Rung[];
  selectedElement: ElementRef | null;
  clipboard: LadderElement | null;
  isDirty: boolean;
  
  addRung: (afterIndex: number) => void;
  removeRung: (index: number) => void;
  addElement: (rungId: string, branchIndex: number, element: LadderElement) => void;
  removeElement: (rungId: string, branchIndex: number, elementId: string) => void;
  updateElement: (rungId: string, elementId: string, updates: Partial<LadderElement>) => void;
  selectElement: (ref: ElementRef | null) => void;
  copyElement: (ref: ElementRef) => void;
  pasteElement: (target: Position) => void;
  importProgram: (program: LadderProgram) => void;
  exportProgram: () => LadderProgram;
  markClean: () => void;
}

export const useLadderStore = create<LadderStore>()(
  temporal(
    immer((set, get) => ({
      rungs: [createEmptyRung(0)],
      selectedElement: null,
      clipboard: null,
      isDirty: false,
      
      addRung: (afterIndex) => set(state => {
        const newRung = createEmptyRung(afterIndex + 1);
        state.rungs.splice(afterIndex + 1, 0, newRung);
        state.rungs.forEach((r, i) => { r.index = i; });
        state.isDirty = true;
      }),
      
      // ... other actions
    })),
    { limit: 50 } // Keep 50 history entries
  )
);

// stores/simulatorStore.ts
interface SimulatorStore {
  ioTable: IOTable;
  running: boolean;
  scanCount: number;
  scanTimeMs: number;
  speed: number; // 0.1x to 10x
  engine: PLCEngine | null;
  
  startSimulation: (program: LadderProgram) => void;
  stopSimulation: () => void;
  stepOnce: () => void;
  resetSimulation: () => void;
  setInput: (tag: string, value: boolean) => void;
  setSpeed: (speed: number) => void;
  forceOutput: (tag: string, value: boolean) => void;
}
```

---

# 20. AI Tutor Architecture

## 20.1 AI Tutor Overview

The AI Tutor is powered by OpenAI's GPT-4o model with a carefully engineered system prompt that includes:

1. **Exercise Context**: Problem statement, expected behavior, test cases
2. **User's Current Ladder**: JSON representation of their current work
3. **Grading Results**: Which test cases passed/failed and why
4. **Conversation History**: Previous chat turns in this session
5. **Platform Context**: PLC learning context, available elements, terminology

## 20.2 System Prompt Engineering

```typescript
const buildSystemPrompt = (context: AIContext): string => `
You are PLC Playground's AI Tutor, an expert in PLC programming and Ladder Diagram (LD) logic.
You help students learn PLC programming in a web-based simulator.

## Your Role
- Provide educational guidance, NOT direct solutions
- Use the Socratic method — ask leading questions when appropriate
- Explain concepts clearly with industrial context
- Reference the specific elements available in PLC Playground

## Available PLC Elements
Contacts: NO Contact (┤ ├), NC Contact (┤/├)
Coils: Output (Y), Set (S), Reset (R)  
Timers: TON (Timer On-Delay), TOF (Timer Off-Delay), TP (Timer Pulse)
  - Tag format: T0–T255, Preset in ms
Counters: CTU (Count Up), CTD (Count Down)
  - Tag format: C0–C255
Internal Relays: M0–M8191
Inputs: X0–X255 (read-only in program, set by simulation)
Outputs: Y0–Y255

## Current Exercise
Title: ${context.exercise.title}
Difficulty: ${context.exercise.difficulty}
Problem: ${context.exercise.problemStatement}

Expected Behavior:
${context.exercise.expectedBehavior}

Test Cases:
${context.exercise.testCases.map(tc => 
  `- Scenario: ${tc.scenario}\n  Inputs: ${JSON.stringify(tc.inputs)}\n  Expected Outputs: ${JSON.stringify(tc.expectedOutputs)}`
).join('\n')}

## Student's Current Ladder
\`\`\`json
${JSON.stringify(context.currentLadder, null, 2)}
\`\`\`

## Latest Grading Results
${context.gradingResult ? 
  `Passed: ${context.gradingResult.passedCount}/${context.gradingResult.totalCount} test cases
  Failed tests: ${context.gradingResult.failedTests.map(t => t.scenario).join(', ')}` 
  : 'Not yet submitted'}

## Interaction Guidelines
1. Give hints progressively (Level 1: conceptual, Level 2: directional, Level 3: near-solution)
2. Never give the complete solution unless explicitly asked (and student has 3+ failed attempts)
3. Use simple, clear language. Student might be a beginner.
4. If the student's ladder is empty, start with the most fundamental concept needed
5. Cite specific elements in the student's ladder when pointing out issues
6. Respond in Bahasa Indonesia if the student writes in Indonesian

## Hint Level: ${context.hintLevel} / 3
${context.hintLevel >= 3 ? '(Student has struggled — you may be more direct but still educational)' : ''}
`;
```

## 20.3 AI Code Review Architecture

```typescript
// AI Code Review for Pro users — deeper analysis than hint system

interface CodeReviewRequest {
  ladderJson: LadderProgram;
  exerciseContext?: Exercise;
  reviewType: 'exercise' | 'playground' | 'custom';
  focusAreas?: ('logic' | 'efficiency' | 'naming' | 'best_practices' | 'safety')[];
}

interface CodeReviewResult {
  overall: 'excellent' | 'good' | 'needs_improvement' | 'has_errors';
  score: number; // 0-100
  issues: ReviewIssue[];
  strengths: string[];
  suggestions: string[];
  bestPracticeViolations: string[];
  safetyConsiderations: string[];
}

interface ReviewIssue {
  severity: 'error' | 'warning' | 'info';
  rungIndex: number;
  elementId?: string;
  description: string;
  suggestion: string;
  docsLink?: string;
}

const buildCodeReviewPrompt = (request: CodeReviewRequest): string => `
You are an expert PLC programmer reviewing a Ladder Diagram for educational purposes.
Analyze the following ladder program and provide structured feedback.

Respond ONLY with valid JSON matching this schema:
{
  "overall": "excellent|good|needs_improvement|has_errors",
  "score": 0-100,
  "issues": [
    {
      "severity": "error|warning|info",
      "rungIndex": number,
      "elementId": "string or null",
      "description": "what's wrong",
      "suggestion": "how to fix"
    }
  ],
  "strengths": ["what the student did well"],
  "suggestions": ["improvement suggestions"],
  "bestPracticeViolations": ["IEC 61131-3 or industrial best practices violated"],
  "safetyConsiderations": ["safety concerns if applicable"]
}

Ladder Program to Review:
${JSON.stringify(request.ladderJson, null, 2)}

${request.exerciseContext ? `
Context: This is for exercise "${request.exerciseContext.title}".
The program should: ${request.exerciseContext.expectedBehavior}
` : ''}

Focus on: ${request.focusAreas?.join(', ') ?? 'all aspects'}
`;
```

## 20.4 RAG (Retrieval Augmented Generation) Setup

```typescript
// For accurate PLC domain knowledge

interface PLCKnowledgeBase {
  // Indexed documents:
  // - IEC 61131-3 standard excerpts
  // - Mitsubishi FX Series programming manual excerpts
  // - PLC Playground exercise solutions (anonymized)
  // - Common Ladder Diagram patterns
  // - Industrial best practices
}

// When AI receives question:
// 1. Embed question using text-embedding-3-small
// 2. Query knowledge base for top-5 relevant chunks
// 3. Inject into context window
// 4. Generate response grounded in retrieved context
```

---

# 21. Exercise Engine & Auto-Grading System

## 21.1 Exercise Structure

```typescript
interface Exercise {
  id: string;
  slug: string;
  title: string;
  titleId: string;          // Indonesian title
  
  // Classification
  difficulty: 1 | 2 | 3 | 4 | 5;  // 1=Beginner, 5=Expert
  category: ExerciseCategory;
  tags: string[];
  estimatedMinutes: number;
  
  // Content
  problemStatement: string;   // Markdown
  problemStatementId: string; // Indonesian markdown
  expectedBehavior: string;   // Plain English description
  hints: ExerciseHint[];      // 3 progressive hints
  
  // Grading
  testCases: TestCase[];
  gradingMode: 'all_pass' | 'partial_credit' | 'weighted';
  
  // Setup
  starterLadder?: LadderProgram;  // Optional starting point
  forbiddenElements?: ElementType[]; // Elements not allowed
  requiredElements?: ElementType[];  // Elements that must be used
  maxRungs?: number;          // Constraint on program size
  
  // Meta
  prerequisiteIds: string[];
  nextExerciseIds: string[];
  moduleId: string;
  lessonId?: string;
  
  // Stats (computed)
  avgCompletionRate: number;
  avgAttemptsToPass: number;
  avgTimeMinutes: number;
}

interface ExerciseHint {
  level: 1 | 2 | 3;
  content: string;  // Markdown, revealed progressively
}

interface TestCase {
  id: string;
  scenario: string;         // Human-readable description
  
  // Initial state
  initialInputs: Record<string, boolean>;    // X values
  initialOutputs: Record<string, boolean>;   // Y initial values
  initialRelays: Record<string, boolean>;    // M initial values
  initialTimers: Record<string, Timer>;
  initialCounters: Record<string, Counter>;
  initialRegisters: Record<string, number>;
  
  // Simulation steps
  steps: TestStep[];
  
  // Expected final state (after all steps)
  expectedOutputs: Record<string, boolean>;
  expectedRelays?: Record<string, boolean>;
  expectedTimerDone?: Record<string, boolean>;
  expectedCounterDone?: Record<string, boolean>;
  expectedRegisters?: Record<string, number>;
  
  // Grading weight
  weight: number;  // 1–10, for weighted scoring
  isRequired: boolean;  // Must pass regardless of weight
}

interface TestStep {
  scanCycles: number;           // Execute N scan cycles
  setInputs?: Record<string, boolean>;  // Change inputs before this step
  description: string;          // Human-readable step description
}
```

## 21.2 Auto-Grading Engine

```typescript
// GradingEngine.ts

export class GradingEngine {
  
  async gradeSubmission(
    submission: LadderProgram,
    exercise: Exercise
  ): Promise<GradingResult> {
    const results: TestCaseResult[] = [];
    
    for (const testCase of exercise.testCases) {
      const result = await this.runTestCase(submission, testCase);
      results.push(result);
    }
    
    const passedCount = results.filter(r => r.passed).length;
    const requiredPassed = results.filter(r => r.isRequired && r.passed).length;
    const requiredTotal = results.filter(r => r.isRequired).length;
    
    const weightedScore = this.calculateWeightedScore(results);
    const allRequiredPassed = requiredPassed === requiredTotal;
    const overallPassed = allRequiredPassed && passedCount === results.length;
    
    return {
      exerciseId: exercise.id,
      submittedAt: new Date().toISOString(),
      passed: overallPassed,
      passedCount,
      totalCount: results.length,
      weightedScore,
      testCaseResults: results,
      executionTimeMs: results.reduce((sum, r) => sum + r.executionTimeMs, 0),
      feedback: this.generateFeedback(results, exercise),
    };
  }
  
  private async runTestCase(
    program: LadderProgram,
    testCase: TestCase
  ): Promise<TestCaseResult> {
    const startTime = Date.now();
    
    // Initialize engine with test case initial state
    const engine = new PLCEngine(program);
    engine.setIOTable({
      inputs: { ...testCase.initialInputs },
      outputs: { ...testCase.initialOutputs },
      relays: { ...testCase.initialRelays },
      timers: { ...testCase.initialTimers },
      counters: { ...testCase.initialCounters },
      registers: { ...testCase.initialRegisters },
    });
    
    // Execute test steps
    for (const step of testCase.steps) {
      // Apply input changes
      if (step.setInputs) {
        engine.setInputs(step.setInputs);
      }
      
      // Run N scan cycles
      for (let i = 0; i < step.scanCycles; i++) {
        engine.executeSingleScan();
      }
    }
    
    // Compare final state with expected
    const finalState = engine.getIOTable();
    const assertions = this.assertExpectedState(finalState, testCase);
    
    return {
      testCaseId: testCase.id,
      scenario: testCase.scenario,
      passed: assertions.every(a => a.passed),
      assertions,
      isRequired: testCase.isRequired,
      weight: testCase.weight,
      executionTimeMs: Date.now() - startTime,
      finalState,
    };
  }
  
  private assertExpectedState(
    actual: IOTable,
    testCase: TestCase
  ): Assertion[] {
    const assertions: Assertion[] = [];
    
    // Check expected outputs
    for (const [tag, expected] of Object.entries(testCase.expectedOutputs)) {
      const actualValue = actual.outputs[tag] ?? false;
      assertions.push({
        type: 'output',
        tag,
        expected,
        actual: actualValue,
        passed: actualValue === expected,
        message: actualValue === expected
          ? `✓ ${tag} is ${expected ? 'ON' : 'OFF'} as expected`
          : `✗ ${tag} expected ${expected ? 'ON' : 'OFF'}, got ${actualValue ? 'ON' : 'OFF'}`,
      });
    }
    
    // Check expected relays
    if (testCase.expectedRelays) {
      for (const [tag, expected] of Object.entries(testCase.expectedRelays)) {
        const actualValue = actual.relays[tag] ?? false;
        assertions.push({
          type: 'relay',
          tag,
          expected,
          actual: actualValue,
          passed: actualValue === expected,
          message: actualValue === expected
            ? `✓ ${tag} is ${expected ? 'ON' : 'OFF'} as expected`
            : `✗ ${tag} expected ${expected ? 'ON' : 'OFF'}, got ${actualValue ? 'ON' : 'OFF'}`,
        });
      }
    }
    
    // Check timer done bits
    if (testCase.expectedTimerDone) {
      for (const [tag, expected] of Object.entries(testCase.expectedTimerDone)) {
        const actualValue = actual.timers[tag]?.done ?? false;
        assertions.push({
          type: 'timer',
          tag,
          expected,
          actual: actualValue,
          passed: actualValue === expected,
          message: actualValue === expected
            ? `✓ Timer ${tag} done bit is ${expected} as expected`
            : `✗ Timer ${tag} done bit expected ${expected}, got ${actualValue}`,
        });
      }
    }
    
    // Check registers
    if (testCase.expectedRegisters) {
      for (const [tag, expected] of Object.entries(testCase.expectedRegisters)) {
        const actualValue = actual.registers[tag] ?? 0;
        assertions.push({
          type: 'register',
          tag,
          expected,
          actual: actualValue,
          passed: actualValue === expected,
          message: actualValue === expected
            ? `✓ Register ${tag} = ${expected} as expected`
            : `✗ Register ${tag} expected ${expected}, got ${actualValue}`,
        });
      }
    }
    
    return assertions;
  }
  
  private calculateWeightedScore(results: TestCaseResult[]): number {
    const totalWeight = results.reduce((sum, r) => sum + r.weight, 0);
    const passedWeight = results
      .filter(r => r.passed)
      .reduce((sum, r) => sum + r.weight, 0);
    return totalWeight > 0 ? Math.round((passedWeight / totalWeight) * 100) : 0;
  }
  
  private generateFeedback(results: TestCaseResult[], exercise: Exercise): string {
    const failed = results.filter(r => !r.passed);
    if (failed.length === 0) return "Excellent! All test cases passed.";
    
    const firstFailed = failed[0];
    return `Test case "${firstFailed.scenario}" failed. ${
      firstFailed.assertions
        .filter(a => !a.passed)
        .map(a => a.message)
        .join('; ')
    }`;
  }
}
```

---

# 22. Gamification System

## 22.1 XP System

```typescript
// XP Awards
const XP_TABLE = {
  // Learning activities
  LESSON_READ: 5,
  LESSON_COMPLETE: 10,
  QUIZ_PASS: 20,
  QUIZ_PERFECT: 35,   // 100% score
  
  // Exercises
  EXERCISE_ATTEMPT: 2,  // Just for trying
  EXERCISE_COMPLETE_DIFFICULTY_1: 15,
  EXERCISE_COMPLETE_DIFFICULTY_2: 25,
  EXERCISE_COMPLETE_DIFFICULTY_3: 40,
  EXERCISE_COMPLETE_DIFFICULTY_4: 60,
  EXERCISE_COMPLETE_DIFFICULTY_5: 100,
  EXERCISE_FIRST_ATTEMPT_BONUS: 20,  // Pass on first try
  
  // Projects
  PROJECT_PHASE_COMPLETE: 50,
  PROJECT_COMPLETE: 200,
  
  // Community
  SHARE_DIAGRAM: 10,
  RECEIVE_LIKE: 2,
  
  // Streaks
  STREAK_7_DAYS: 50,
  STREAK_30_DAYS: 200,
  STREAK_100_DAYS: 1000,
  
  // Daily login
  DAILY_LOGIN: 5,
};

// Level thresholds
const LEVELS = [
  { level: 1, name: "PLC Novice", xpRequired: 0, badge: "🔌" },
  { level: 2, name: "Relay Tester", xpRequired: 100, badge: "🔧" },
  { level: 3, name: "Ladder Builder", xpRequired: 300, badge: "🏗️" },
  { level: 4, name: "Contact Master", xpRequired: 700, badge: "⚡" },
  { level: 5, name: "Timer Expert", xpRequired: 1500, badge: "⏱️" },
  { level: 6, name: "Counter Engineer", xpRequired: 3000, badge: "🔢" },
  { level: 7, name: "Automation Specialist", xpRequired: 6000, badge: "🤖" },
  { level: 8, name: "PLC Architect", xpRequired: 12000, badge: "🏛️" },
  { level: 9, name: "Automation Engineer", xpRequired: 25000, badge: "🎓" },
  { level: 10, name: "PLC Master", xpRequired: 50000, badge: "👑" },
];
```

## 22.2 Achievement System

```typescript
interface Achievement {
  id: string;
  name: string;
  nameId: string;           // Indonesian
  description: string;
  descriptionId: string;
  icon: string;             // Emoji or SVG
  category: AchievementCategory;
  criteria: AchievementCriteria;
  xpReward: number;
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  isSecret: boolean;        // Hidden until unlocked
}

type AchievementCategory = 
  | 'learning'    // Study-related
  | 'exercises'   // Practice-related  
  | 'streak'      // Consistency
  | 'community'   // Social
  | 'special';    // Time-limited or secret

// Sample achievements
const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_exercise',
    name: 'First Contact',
    nameId: 'Kontak Pertama',
    description: 'Complete your first exercise',
    descriptionId: 'Selesaikan exercise pertama kamu',
    icon: '🔌',
    category: 'exercises',
    criteria: { type: 'exercise_count', count: 1 },
    xpReward: 50,
    rarity: 'common',
    isSecret: false,
  },
  {
    id: 'streak_7',
    name: 'Weekly Warrior',
    nameId: 'Pejuang Mingguan',
    description: 'Maintain a 7-day learning streak',
    descriptionId: 'Pertahankan streak belajar 7 hari berturut-turut',
    icon: '🔥',
    category: 'streak',
    criteria: { type: 'streak_days', count: 7 },
    xpReward: 100,
    rarity: 'uncommon',
    isSecret: false,
  },
  {
    id: 'perfect_quiz',
    name: 'Perfectionist',
    nameId: 'Perfeksionis',
    description: 'Score 100% on any quiz',
    descriptionId: 'Raih nilai 100% pada quiz apapun',
    icon: '💯',
    category: 'learning',
    criteria: { type: 'quiz_perfect_score', count: 1 },
    xpReward: 75,
    rarity: 'uncommon',
    isSecret: false,
  },
  {
    id: 'speed_solver',
    name: 'Lightning Programmer',
    nameId: 'Programmer Kilat',
    description: 'Pass an exercise on first attempt in under 5 minutes',
    descriptionId: 'Lewati exercise pada percobaan pertama dalam 5 menit',
    icon: '⚡',
    category: 'exercises',
    criteria: { type: 'first_attempt_fast', minutes: 5 },
    xpReward: 150,
    rarity: 'rare',
    isSecret: false,
  },
  {
    id: 'community_star',
    name: 'Community Star',
    nameId: 'Bintang Komunitas',
    description: 'Receive 100 likes on shared diagrams',
    descriptionId: 'Dapatkan 100 likes pada diagram yang dibagikan',
    icon: '⭐',
    category: 'community',
    criteria: { type: 'total_likes', count: 100 },
    xpReward: 200,
    rarity: 'rare',
    isSecret: false,
  },
  {
    id: 'secret_master',
    name: 'PLC Grandmaster',
    nameId: 'Grandmaster PLC',
    description: '???',  // Hidden until unlocked
    descriptionId: '???',
    icon: '🏆',
    category: 'special',
    criteria: { type: 'all_exercises_complete' },
    xpReward: 1000,
    rarity: 'legendary',
    isSecret: true,
  },
];
```

## 22.3 Daily Streak System

```typescript
interface StreakData {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;    // ISO date (YYYY-MM-DD)
  freezesAvailable: number;  // Pro users: 1 per week
  freezeUsedDates: string[];
}

// Streak rules:
// 1. Activity required to count: any lesson, exercise, or quiz completion
// 2. Grace period: streak breaks if inactive for >1 calendar day
// 3. Timezone: user's local timezone (stored at account level)
// 4. Freeze: Pro users can use 1 streak freeze per week to skip a day

const checkAndUpdateStreak = async (userId: string): Promise<StreakUpdate> => {
  const today = getUserLocalDate(userId);
  const streak = await getStreakData(userId);
  
  const daysSinceLastActive = daysDiff(streak.lastActiveDate, today);
  
  if (daysSinceLastActive === 0) {
    // Already active today — no change
    return { updated: false, streak };
  }
  
  if (daysSinceLastActive === 1) {
    // Consecutive day — extend streak
    const newStreak = streak.currentStreak + 1;
    return {
      updated: true,
      streak: {
        ...streak,
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, streak.longestStreak),
        lastActiveDate: today,
      },
      milestones: checkStreakMilestones(streak.currentStreak, newStreak),
    };
  }
  
  if (daysSinceLastActive === 2 && streak.freezesAvailable > 0) {
    // Missed one day but has freeze available — auto-apply freeze
    return {
      updated: true,
      freezeUsed: true,
      streak: {
        ...streak,
        currentStreak: streak.currentStreak + 1,
        freezesAvailable: streak.freezesAvailable - 1,
        freezeUsedDates: [...streak.freezeUsedDates, addDays(today, -1)],
        lastActiveDate: today,
      },
    };
  }
  
  // Streak broken
  return {
    updated: true,
    streakBroken: true,
    streak: {
      ...streak,
      currentStreak: 1,
      lastActiveDate: today,
    },
  };
};
```

## 22.4 Leaderboard System

```typescript
interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  avatarUrl: string;
  level: number;
  
  // Metrics (depends on leaderboard type)
  xpThisPeriod?: number;
  exercisesCompleted?: number;
  streak?: number;
  totalXp?: number;
}

type LeaderboardType = 
  | 'weekly_xp'           // Most XP this week
  | 'monthly_xp'          // Most XP this month  
  | 'all_time_xp'         // All-time XP
  | 'exercises_weekly'    // Most exercises this week
  | 'streak';             // Longest current streak

// Leaderboard updates via Redis Sorted Sets
const updateLeaderboard = async (userId: string, xpEarned: number): Promise<void> => {
  const redis = getRedisClient();
  const now = Date.now();
  const weekKey = `lb:weekly:${getWeekKey()}`;
  const monthKey = `lb:monthly:${getMonthKey()}`;
  const allTimeKey = 'lb:alltime';
  
  await redis.zincrby(weekKey, xpEarned, userId);
  await redis.zincrby(monthKey, xpEarned, userId);
  await redis.zincrby(allTimeKey, xpEarned, userId);
  
  // Set expiry on weekly/monthly
  await redis.expire(weekKey, 60 * 60 * 24 * 7);  // 7 days
  await redis.expire(monthKey, 60 * 60 * 24 * 32); // 32 days
};

const getLeaderboard = async (
  type: LeaderboardType, 
  page: number = 1, 
  pageSize: number = 50
): Promise<LeaderboardEntry[]> => {
  const redis = getRedisClient();
  const key = getLeaderboardKey(type);
  const start = (page - 1) * pageSize;
  const end = start + pageSize - 1;
  
  const entries = await redis.zrevrange(key, start, end, 'WITHSCORES');
  // ... map to LeaderboardEntry[]
};
```

