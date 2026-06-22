import { LadderProgram } from './types';

export interface PLCTestStep {
  timeMs: number;
  inputs: Record<string, boolean>;
  expectedOutputs: Record<string, boolean>;
  description: string;
}

export interface PLCTestCase {
  name: string;
  steps: PLCTestStep[];
}

export interface PLCChallenge {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  ioConfig: {
    inputs: { tag: string; label: string; description: string }[];
    outputs: { tag: string; label: string; description: string }[];
  };
  testSuite: PLCTestCase[];
  initialProgram?: LadderProgram;
}

export const challenges: PLCChallenge[] = [
  {
    id: 'ch-latching',
    title: 'Latching Control (Direct On Line)',
    difficulty: 'Easy',
    description: `### Goal
Design a latching motor control circuit.

### Operation
- Pressing **START** (\`X0\`) must turn on the **MOTOR** (\`Y0\`).
- When **START** is released, the **MOTOR** must remain running (**latched**).
- Pressing **STOP** (\`X1\`) must stop the **MOTOR** immediately.
- If both buttons are pressed at the same time, **STOP** must take precedence (safety first).`,
    ioConfig: {
      inputs: [
        { tag: 'X0', label: 'START', description: 'Normally Open push button to start the motor' },
        { tag: 'X1', label: 'STOP', description: 'Normally Closed push button to stop the motor' }
      ],
      outputs: [
        { tag: 'Y0', label: 'MOTOR', description: 'Motor contactor output' }
      ]
    },
    testSuite: [
      {
        name: 'Normal Start and Latch',
        steps: [
          { timeMs: 0, inputs: { X0: false, X1: false }, expectedOutputs: { Y0: false }, description: 'Initial state: Motor is OFF' },
          { timeMs: 100, inputs: { X0: true, X1: false }, expectedOutputs: { Y0: true }, description: 'START button pressed: Motor turns ON' },
          { timeMs: 300, inputs: { X0: false, X1: false }, expectedOutputs: { Y0: true }, description: 'START button released: Motor stays ON (Latched)' }
        ]
      },
      {
        name: 'Stop Precedence',
        steps: [
          { timeMs: 0, inputs: { X0: true, X1: false }, expectedOutputs: { Y0: true }, description: 'Motor is running' },
          { timeMs: 100, inputs: { X0: true, X1: true }, expectedOutputs: { Y0: false }, description: 'Both START and STOP pressed: Motor turns OFF' },
          { timeMs: 300, inputs: { X0: false, X1: false }, expectedOutputs: { Y0: false }, description: 'Both released: Motor stays OFF' }
        ]
      }
    ]
  },
  {
    id: 'ch-interlock',
    title: 'Forward / Reverse Interlock',
    difficulty: 'Medium',
    description: `### Goal
Design a safety interlocking circuit for a dual-direction motor.

### Operation
- Pressing **FWD_START** (\`X0\`) turns on **FORWARD** (\`Y0\`).
- Pressing **REV_START** (\`X1\`) turns on **REVERSE** (\`Y1\`).
- **Interlock Safety**: Both outputs **FORWARD** (\`Y0\`) and **REVERSE** (\`Y1\`) **MUST NEVER** be active at the same time. If FORWARD is active, pressing REV_START must do nothing.
- Pressing **STOP** (\`X2\`) turns OFF any active output immediately.`,
    ioConfig: {
      inputs: [
        { tag: 'X0', label: 'FWD_START', description: 'Normally Open push button for forward motion' },
        { tag: 'X1', label: 'REV_START', description: 'Normally Open push button for reverse motion' },
        { tag: 'X2', label: 'STOP', description: 'Normally Closed push button to stop both directions' }
      ],
      outputs: [
        { tag: 'Y0', label: 'FORWARD', description: 'Forward direction contactor' },
        { tag: 'Y1', label: 'REVERSE', description: 'Reverse direction contactor' }
      ]
    },
    testSuite: [
      {
        name: 'Forward and Interlock',
        steps: [
          { timeMs: 0, inputs: { X0: false, X1: false, X2: false }, expectedOutputs: { Y0: false, Y1: false }, description: 'Initial state: both OFF' },
          { timeMs: 100, inputs: { X0: true, X1: false, X2: false }, expectedOutputs: { Y0: true, Y1: false }, description: 'FWD pressed: FORWARD output turns ON' },
          { timeMs: 300, inputs: { X0: false, X1: true, X2: false }, expectedOutputs: { Y0: true, Y1: false }, description: 'REV pressed while FWD running: REVERSE stays OFF (Interlock active)' },
          { timeMs: 500, inputs: { X0: false, X1: false, X2: true }, expectedOutputs: { Y0: false, Y1: false }, description: 'STOP pressed: FORWARD turns OFF' }
        ]
      },
      {
        name: 'Reverse and Interlock',
        steps: [
          { timeMs: 0, inputs: { X0: false, X1: true, X2: false }, expectedOutputs: { Y0: false, Y1: true }, description: 'REV pressed: REVERSE output turns ON' },
          { timeMs: 200, inputs: { X0: true, X1: false, X2: false }, expectedOutputs: { Y0: false, Y1: true }, description: 'FWD pressed while REV running: FORWARD stays OFF (Interlock active)' }
        ]
      }
    ]
  },
  {
    id: 'ch-delay-off',
    title: 'Delay-OFF Pump Control',
    difficulty: 'Hard',
    description: `### Goal
Create a delayed turn-off pump system using a TON timer.

### Operation
- Activating a sensor pulse **SENSOR** (\`X0\` turns ON, then turns OFF) must trigger the **PUMP** (\`Y0\`) to turn ON immediately.
- When **SENSOR** (\`X0\`) becomes OFF, the **PUMP** (\`Y0\`) must remain running for **3 seconds (3000ms)** before automatically turning OFF.
- If **SENSOR** (\`X0\`) is pressed again during the cooldown, the timer resets and the pump remains ON.`,
    ioConfig: {
      inputs: [
        { tag: 'X0', label: 'SENSOR', description: 'Sensor input pulse' }
      ],
      outputs: [
        { tag: 'Y0', label: 'PUMP', description: 'Pump control output' }
      ]
    },
    testSuite: [
      {
        name: 'Sensor Pulse Delay-OFF',
        steps: [
          { timeMs: 0, inputs: { X0: false }, expectedOutputs: { Y0: false }, description: 'Initial state: Pump is OFF' },
          { timeMs: 100, inputs: { X0: true }, expectedOutputs: { Y0: true }, description: 'Sensor active: Pump turns ON' },
          { timeMs: 500, inputs: { X0: false }, expectedOutputs: { Y0: true }, description: 'Sensor turns OFF: Pump remains ON (3s delay starts)' },
          { timeMs: 2500, inputs: { X0: false }, expectedOutputs: { Y0: true }, description: 'After 2 seconds: Pump is still running' },
          { timeMs: 4000, inputs: { X0: false }, expectedOutputs: { Y0: false }, description: 'After 3.5 seconds: Pump automatically turns OFF' }
        ]
      }
    ]
  }
];
