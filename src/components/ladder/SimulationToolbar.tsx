"use client";

import { useLadderStore } from "@/store/useLadderStore";
import { Play, Square, RotateCcw, Plus, Trash2, ArrowUp, ArrowDown, Save, Upload, FileCode, Copy, Download, X } from "lucide-react";
import { useRef, useState } from "react";
import { compileToMnemonic, PlcDialect } from "@/lib/plc/mnemonicCompiler";
import { challenges } from "@/lib/plc/challenges";

export function SimulationToolbar() {
  const { 
     program, 
     simulationRunning, 
     startSimulation, 
     stopSimulation, 
     addRow, 
     selectedRows, 
     deleteSelectedRows, 
     moveSelectedRows,
     loadProgram,
     currentChallenge,
     selectChallenge
  } = useLadderStore();
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dialect, setDialect] = useState<PlcDialect>('mitsubishi');
  const [showMnemonicModal, setShowMnemonicModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSave = () => {
     const json = JSON.stringify(program, null, 2);
     const blob = new Blob([json], { type: "application/json" });
     const url = URL.createObjectURL(blob);
     const a = document.createElement("a");
     a.href = url;
     a.download = "plc_program.json";
     a.click();
     URL.revokeObjectURL(url);
  };

  const handleLoad = (e: React.ChangeEvent<HTMLInputElement>) => {
     const file = e.target.files?.[0];
     if (!file) return;
     
     const reader = new FileReader();
     reader.onload = (ev) => {
        try {
           const parsed = JSON.parse(ev.target?.result as string);
           if (parsed.version && parsed.grid) {
              loadProgram(parsed);
           } else {
              alert("Invalid PLC Program file.");
           }
        } catch (error) {
           alert("Error parsing file.");
        }
     };
     reader.readAsText(file);
     
     // Reset input so the same file can be selected again
     if (fileInputRef.current) {
        fileInputRef.current.value = "";
     }
  };

  const mnemonicText = compileToMnemonic(program, dialect);

  const handleCopyMnemonic = () => {
     navigator.clipboard.writeText(mnemonicText);
     setCopied(true);
     setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadMnemonic = () => {
     const blob = new Blob([mnemonicText], { type: "text/plain" });
     const url = URL.createObjectURL(blob);
     const a = document.createElement("a");
     a.href = url;
     a.download = `plc_program_${dialect}.txt`;
     a.click();
     URL.revokeObjectURL(url);
  };

  return (
    <div className="h-14 border-b bg-white flex items-center px-4 justify-between">
      <div className="flex gap-2">
        {!simulationRunning ? (
          <button 
            onClick={startSimulation}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium transition-colors"
          >
            <Play size={18} />
            Simulate
          </button>
        ) : (
          <button 
            onClick={stopSimulation}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium transition-colors"
          >
            <Square size={18} />
            Stop
          </button>
        )}
        <button 
          onClick={stopSimulation}
          className="flex items-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-800 px-4 py-2 rounded font-medium transition-colors"
        >
          <RotateCcw size={18} />
          Reset
        </button>
        
        <div className="w-px h-6 bg-slate-300 mx-2 self-center"></div>
        
        {selectedRows.length > 0 && (
           <>
              <button 
                 onClick={deleteSelectedRows}
                 className="flex items-center gap-2 bg-red-100 hover:bg-red-200 text-red-600 px-3 py-2 rounded font-medium transition-colors"
                 title="Delete Selected Rows"
              >
                 <Trash2 size={18} />
              </button>
              <button 
                 onClick={() => moveSelectedRows('up')}
                 className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded font-medium transition-colors"
                 title="Move Selected Up"
              >
                 <ArrowUp size={18} />
              </button>
              <button 
                 onClick={() => moveSelectedRows('down')}
                 className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded font-medium transition-colors"
                 title="Move Selected Down"
              >
                 <ArrowDown size={18} />
              </button>
              <div className="w-px h-6 bg-slate-300 mx-2 self-center"></div>
           </>
        )}
        
        <button 
           onClick={addRow}
           className="flex items-center gap-2 bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded font-medium transition-colors"
           title="Add New Row"
        >
           <Plus size={18} />
           Add Rung
        </button>

        <div className="w-px h-6 bg-slate-300 mx-2 self-center"></div>

        {/* Challenge Selection Dropdown */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-lg border border-slate-200">
          <span className="text-xs font-bold text-slate-500 px-1 uppercase tracking-wider">Mission:</span>
          <select
            value={currentChallenge?.id || ""}
            onChange={(e) => selectChallenge(e.target.value || null)}
            className="text-xs font-bold text-slate-700 bg-white border border-slate-300 rounded px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <option value="">Sandbox Mode (Free Edit)</option>
            {challenges.map(c => (
              <option key={c.id} value={c.id}>
                {c.difficulty === 'Easy' && '🟢 '}
                {c.difficulty === 'Medium' && '🟡 '}
                {c.difficulty === 'Hard' && '🔴 '}
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="flex gap-2">
         <button 
            onClick={() => setShowMnemonicModal(true)}
            className="flex items-center gap-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 px-4 py-2 rounded font-medium transition-colors"
            title="View Instruction List (Mnemonic)"
         >
            <FileCode size={18} />
            Mnemonic
         </button>

         <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded font-medium transition-colors"
         >
            <Save size={18} />
            Save JSON
         </button>
         
         <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded font-medium transition-colors"
         >
            <Upload size={18} />
            Load
         </button>
         <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleLoad} 
            accept=".json" 
            className="hidden" 
         />
      </div>

      {/* Mnemonic Code Modal */}
      {showMnemonicModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl border w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh]">
            {/* Header */}
            <div className="px-6 py-4 border-b flex items-center justify-between bg-slate-50">
              <h3 className="font-semibold text-slate-900 text-lg flex items-center gap-2">
                <FileCode className="text-indigo-600" />
                PLC Instruction List (Mnemonic)
              </h3>
              <button 
                onClick={() => setShowMnemonicModal(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Dialect Selector Tabs */}
            <div className="px-6 py-3 bg-slate-100 border-b flex gap-1.5">
              {(['mitsubishi', 'omron', 'kglwin'] as const).map((d) => (
                <button
                  key={d}
                  onClick={() => setDialect(d)}
                  className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-md transition-all ${
                    dialect === d
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 border'
                  }`}
                >
                  {d === 'mitsubishi' && 'Mitsubishi'}
                  {d === 'omron' && 'Omron (CX-Prog)'}
                  {d === 'kglwin' && 'KGL-WIN (LS)'}
                </button>
              ))}
            </div>
            
            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1 bg-slate-900 text-slate-100 font-mono text-sm leading-relaxed whitespace-pre">
              {mnemonicText}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t flex justify-end gap-3 bg-slate-50">
              <button
                onClick={handleCopyMnemonic}
                className="flex items-center gap-2 px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded font-medium transition-colors animate-none"
              >
                <Copy size={16} />
                {copied ? "Copied!" : "Copy"}
              </button>
              <button
                onClick={handleDownloadMnemonic}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded font-medium transition-colors"
              >
                <Download size={16} />
                Download .txt
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
