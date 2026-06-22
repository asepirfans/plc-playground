import { LadderProgram, IOTable } from './types';
import { PLCEngine } from './PLCEngine';
import { PLCChallenge, PLCTestCase } from './challenges';

export interface TestStepResult {
  timeMs: number;
  description: string;
  expected: Record<string, boolean>;
  actual: Record<string, boolean>;
  passed: boolean;
}

export interface TestCaseResult {
  name: string;
  passed: boolean;
  steps: TestStepResult[];
}

export interface ChallengeValidationResult {
  challengeId: string;
  passed: boolean;
  testCases: TestCaseResult[];
}

export function runChallengeTests(program: LadderProgram, challenge: PLCChallenge): ChallengeValidationResult {
  const testCaseResults: TestCaseResult[] = [];
  let challengePassed = true;

  // We will run each test case independently
  challenge.testSuite.forEach((testCase) => {
    // 1. Create a clean engine instance
    const engine = new PLCEngine(program);
    
    // Set a reliable scan interval (e.g. 10ms is standard for PLC Engine)
    const scanInterval = 10; 
    
    // Find maximum time in this test case
    const maxTime = Math.max(...testCase.steps.map(s => s.timeMs));
    
    const stepResults: TestStepResult[] = [];
    let testCasePassed = true;

    // Track active input state
    let currentInputs: Record<string, boolean> = {};

    // Helper to find the active inputs at time `t`
    const getInputsForTime = (t: number): Record<string, boolean> => {
      // Find the step that is closest to `t` but not in the future
      let activeStep = testCase.steps[0];
      testCase.steps.forEach(step => {
        if (step.timeMs <= t && step.timeMs > activeStep.timeMs) {
          activeStep = step;
        }
      });
      return activeStep ? activeStep.inputs : {};
    };

    // Run synchronous simulation loop in 10ms intervals
    for (let t = 0; t <= maxTime; t += scanInterval) {
      // Update inputs
      const newInputs = getInputsForTime(t);
      // Merge with previous inputs to ensure persistence of state
      currentInputs = { ...currentInputs, ...newInputs };
      
      // Inject inputs to engine
      engine.forceInput(Object.keys(currentInputs)[0] || '', false); // Trigger initialization
      for (const [tag, val] of Object.entries(currentInputs)) {
        engine.forceInput(tag, val);
      }

      // Execute scan cycle (this evaluates logic and updates timers/coils)
      // Accessing private method for headless run
      (engine as any).executeProgram();

      // Check if this time `t` is a verification checkpoint
      const checkpoint = testCase.steps.find(s => Math.abs(s.timeMs - t) < scanInterval / 2);
      if (checkpoint) {
        const actualOutputs: Record<string, boolean> = {};
        const expectedOutputs = checkpoint.expectedOutputs;
        let stepPassed = true;

        const ioTable = engine.getIOTable();

        for (const tag of Object.keys(expectedOutputs)) {
          let val = false;
          if (tag.startsWith('Y')) {
            val = ioTable.outputs[tag] ?? false;
          } else if (tag.startsWith('M')) {
            val = ioTable.relays[tag] ?? false;
          } else if (tag.startsWith('T')) {
            val = ioTable.timers[tag]?.done ?? false;
          }
          
          actualOutputs[tag] = val;
          if (val !== expectedOutputs[tag]) {
            stepPassed = false;
          }
        }

        if (!stepPassed) {
          testCasePassed = false;
        }

        stepResults.push({
          timeMs: checkpoint.timeMs,
          description: checkpoint.description,
          expected: expectedOutputs,
          actual: actualOutputs,
          passed: stepPassed
        });
      }
    }

    if (!testCasePassed) {
      challengePassed = false;
    }

    testCaseResults.push({
      name: testCase.name,
      passed: testCasePassed,
      steps: stepResults
    });
  });

  return {
    challengeId: challenge.id,
    passed: challengePassed,
    testCases: testCaseResults
  };
}
