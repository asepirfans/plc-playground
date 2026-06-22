"use client";

import { useLadderStore } from "@/store/useLadderStore";
import { useState, useRef, useEffect } from "react";
import { Plus, Lock } from "lucide-react";

export function IOMonitor() {
  const { 
    ioTable, 
    forceInput, 
    simulationRunning, 
    inputTags, 
    outputTags, 
    addInputTag, 
    addOutputTag 
  } = useLadderStore();

  const [latchedInputs, setLatchedInputs] = useState<Record<string, boolean>>({});
  const holdTimeouts = useRef<Record<string, NodeJS.Timeout>>({});
  const isHolding = useRef<Record<string, boolean>>({});

  // Reset latch when simulation stops
  useEffect(() => {
    if (!simulationRunning) {
      setLatchedInputs({});
      // Clear all active timeouts
      Object.values(holdTimeouts.current).forEach(t => clearTimeout(t));
      holdTimeouts.current = {};
      isHolding.current = {};
    }
  }, [simulationRunning]);

  const handlePointerDown = (tag: string, e: React.PointerEvent) => {
    if (!simulationRunning) return;
    e.currentTarget.releasePointerCapture(e.pointerId);

    // If it's already latched, clicking it again unlatches it
    if (latchedInputs[tag]) {
      setLatchedInputs(prev => {
        const next = { ...prev };
        delete next[tag];
        return next;
      });
      forceInput(tag, false);
      return;
    }

    // Momentary action start
    forceInput(tag, true);
    isHolding.current[tag] = true;

    // Start 1.5-second hold timer to LATCH (hold) the input
    holdTimeouts.current[tag] = setTimeout(() => {
      if (isHolding.current[tag]) {
        setLatchedInputs(prev => ({ ...prev, [tag]: true }));
        console.log(`Input ${tag} is now LATCHED (held)`);
      }
    }, 1500);
  };

  const handlePointerUpOrLeave = (tag: string) => {
    if (!simulationRunning) return;
    
    isHolding.current[tag] = false;
    if (holdTimeouts.current[tag]) {
      clearTimeout(holdTimeouts.current[tag]);
      delete holdTimeouts.current[tag];
    }

    // Only turn off if it was NOT successfully latched
    if (!latchedInputs[tag]) {
      forceInput(tag, false);
    }
  };

  const handleAddInput = () => {
    const defaultVal = `X${inputTags.length}`;
    const tag = window.prompt("Enter new input tag (e.g. X8):", defaultVal);
    if (tag) {
      addInputTag(tag);
    }
  };

  const handleAddOutput = () => {
    const defaultVal = `Y${outputTags.length}`;
    const tag = window.prompt("Enter new output tag (e.g. Y8):", defaultVal);
    if (tag) {
      addOutputTag(tag);
    }
  };

  return (
    <div className="w-64 border-l bg-slate-100 p-4 h-full flex flex-col overflow-y-auto">
      <h3 className="font-bold text-slate-800 mb-4">I/O Monitor</h3>
      
      {/* Inputs Section */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-semibold text-slate-500">INPUTS (X)</h4>
          <button 
            onClick={handleAddInput}
            className="p-1 hover:bg-slate-200 text-slate-600 rounded transition-colors"
            title="Add Input Tag"
          >
            <Plus size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {inputTags.map(tag => {
            const isOn = ioTable.inputs[tag] ?? false;
            const isLatched = latchedInputs[tag] ?? false;
            
            return (
              <button
                key={tag}
                onPointerDown={(e) => handlePointerDown(tag, e)}
                onPointerUp={() => handlePointerUpOrLeave(tag)}
                onPointerLeave={() => handlePointerUpOrLeave(tag)}
                disabled={!simulationRunning}
                className={`flex flex-col items-center justify-center p-2 rounded border relative transition-colors ${
                  isOn 
                    ? "bg-green-500 border-green-600 text-white shadow-[0_0_10px_rgba(34,197,94,0.5)]" 
                    : "bg-white border-slate-300 text-slate-600 hover:bg-slate-50"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
                title={simulationRunning ? "Hold for 1.5s to lock (latch) this input" : ""}
              >
                {isLatched && (
                  <div className="absolute top-1 right-1 text-white bg-green-700/80 p-0.5 rounded-full" title="Locked (Held)">
                    <Lock size={8} />
                  </div>
                )}
                <div className={`w-3 h-3 rounded-full mb-1 ${isOn ? "bg-white" : "bg-slate-300"}`} />
                <span className="text-xs font-mono">{tag}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Outputs Section */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <h4 className="text-sm font-semibold text-slate-500">OUTPUTS (Y)</h4>
          <button 
            onClick={handleAddOutput}
            className="p-1 hover:bg-slate-200 text-slate-600 rounded transition-colors"
            title="Add Output Tag"
          >
            <Plus size={16} />
          </button>
        </div>
        
        <div className="grid grid-cols-4 gap-2">
          {outputTags.map(tag => {
            const isOn = ioTable.outputs[tag] ?? false;
            return (
              <div
                key={tag}
                className={`flex flex-col items-center justify-center p-2 rounded border transition-colors ${
                  isOn 
                    ? "bg-blue-500 border-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.5)]" 
                    : "bg-slate-200 border-slate-300 text-slate-500"
                }`}
              >
                <div className={`w-3 h-3 rounded-full mb-1 ${isOn ? "bg-white" : "bg-slate-300"}`} />
                <span className="text-xs font-mono">{tag}</span>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Simulation status indicator */}
      <div className="mt-auto p-4 bg-slate-200 rounded text-center">
         <span className="text-sm font-medium text-slate-600">Status</span>
         <div className={`mt-1 font-bold ${simulationRunning ? "text-green-600" : "text-slate-500"}`}>
            {simulationRunning ? "RUNNING" : "STOPPED"}
         </div>
      </div>
    </div>
  );
}
