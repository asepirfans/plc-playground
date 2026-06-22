"use client";

import { useLadderStore } from "@/store/useLadderStore";
import { useDroppable } from "@dnd-kit/core";
import { LadderElement, Position } from "@/lib/plc/types";
import { Trash2 } from "lucide-react";

function DroppableCell({ row, col, children }: { row: number; col: number; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({
    id: `cell-${row}-${col}`,
    data: { position: { row, col } as Position },
  });

  return (
    <div
      ref={setNodeRef}
      className={`flex-1 min-w-[3.5rem] h-16 border border-dashed flex items-center justify-center relative transition-colors ${
        isOver ? "bg-blue-100 border-blue-500" : "border-slate-200"
      }`}
    >
      {children}
    </div>
  );
}

function RenderElement({ element, powerFlow, ioTable, onDelete, onEdit }: { element: LadderElement; powerFlow: boolean; ioTable: any; onDelete: () => void; onEdit: () => void }) {
  if (element.type === 'WIRE') {
     return (
        <div className={`w-full h-full flex items-center justify-center relative group`}>
           <div className={`w-full h-1 ${powerFlow ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-slate-800'}`} />
           <button 
             onClick={onDelete}
             className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-20"
           >
             <Trash2 size={12} />
           </button>
        </div>
     );
  }

  if (element.type === 'TON_COIL') {
     const timer = ioTable.timers[element.tag];
     const accumulated = timer?.accumulator || 0;
     const preset = element.presetTime || 0;
     const isDone = timer?.done || false;

     return (
        <div 
          onDoubleClick={onEdit}
          className={`bg-white border rounded shadow-sm w-full mx-1 h-14 flex flex-col items-center justify-center relative group cursor-pointer hover:border-slate-400 select-none ${powerFlow ? "border-green-500 bg-green-50 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "border-slate-300"}`}
          title="Double click to edit"
        >
          <span className={`text-[9px] font-bold absolute top-0 w-full text-center truncate px-1 ${isDone ? 'text-green-600' : 'text-slate-500'}`}>{element.tag} (TON)</span>
          <span className="font-mono text-[9px] mt-3">PT:{preset}</span>
          <span className="font-mono text-[9px]">AT:{accumulated}</span>
          <div className={`absolute left-0 w-[5px] h-1 top-1/2 -translate-y-1/2 ${powerFlow ? 'bg-green-500' : 'bg-slate-800'}`}></div>
          <div className={`absolute right-0 w-[5px] h-1 top-1/2 -translate-y-1/2 ${powerFlow ? 'bg-green-500' : 'bg-slate-800'}`}></div>
          <button onClick={onDelete} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-20">
            <Trash2 size={12} />
          </button>
        </div>
     );
  }

  let symbol = "";
  let isActive = false;
  
  const tagValue = ioTable.inputs[element.tag] || ioTable.outputs[element.tag] || ioTable.timers[element.tag]?.done || false;

  switch (element.type) {
    case "NO_CONTACT": 
       symbol = "┤ ├"; 
       isActive = tagValue;
       break;
    case "NC_CONTACT": 
       symbol = "┤/├"; 
       isActive = !tagValue;
       break;
    case "TON_CONTACT": 
       symbol = "┤T├"; 
       isActive = ioTable.timers[element.tag]?.done || false;
       break;
    case "OUTPUT_COIL": 
       symbol = "( )"; 
       isActive = powerFlow;
       break;
    case "SET_COIL": 
       symbol = "(S)"; 
       isActive = powerFlow;
       break;
    case "RESET_COIL": 
       symbol = "(R)"; 
       isActive = powerFlow;
       break;
    default: 
       symbol = "?";
  }

  const rightWirePowered = powerFlow && (element.type.includes('COIL') ? true : isActive);

  return (
    <div 
      onDoubleClick={onEdit}
      className={`bg-white border rounded shadow-sm w-full mx-1 h-14 flex flex-col items-center justify-center relative group cursor-pointer hover:border-slate-400 select-none ${isActive ? "text-green-600 border-green-500 bg-green-50 shadow-[0_0_8px_rgba(34,197,94,0.5)]" : "text-slate-800 border-slate-300"}`}
      title="Double click to edit"
    >
      <span className="text-[9px] font-bold absolute top-0 w-full text-center truncate px-1 text-slate-500">{element.tag}</span>
      <span className="font-mono text-base mt-2">{symbol}</span>
      {/* Visual connection wires to the cell edges */}
      <div className={`absolute left-0 w-[5px] h-1 top-1/2 -translate-y-1/2 ${powerFlow ? 'bg-green-500' : 'bg-slate-800'}`}></div>
      <div className={`absolute right-0 w-[5px] h-1 top-1/2 -translate-y-1/2 ${rightWirePowered ? 'bg-green-500' : 'bg-slate-800'}`}></div>
      
      <button 
        onClick={onDelete}
        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity z-20"
      >
        <Trash2 size={12} />
      </button>
    </div>
  );
}

function WireDownConnector({ isActive, isPowered, onToggle }: { isActive: boolean, isPowered: boolean, onToggle: () => void }) {
  return (
     <div className="absolute left-[-4px] top-1/2 h-[72px] w-[8px] group z-30">
        {isActive && (
           <div className={`absolute left-[2px] w-[4px] h-full ${isPowered ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]' : 'bg-slate-800'}`} />
        )}
        <button 
           onClick={onToggle}
           className={`absolute top-4 w-6 h-6 -left-2 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity`}
        >
           <div className={`w-5 h-5 rounded-full flex items-center justify-center text-white font-bold leading-none pb-0.5 border-2 border-white shadow cursor-pointer ${isActive ? 'bg-red-500' : 'bg-blue-500'}`}>
              {isActive ? '-' : '+'}
           </div>
        </button>
     </div>
  );
}

export function LadderCanvas() {
  const { program, powerFlow, ioTable, deleteElement, toggleWire, selectedRows, toggleRowSelection, openParameterModal } = useLadderStore();
  const rows = program.config.gridRows;
  const cols = program.config.gridCols;

  return (
    <div className="absolute inset-0 overflow-auto bg-slate-50 p-8">
      <div className="bg-white rounded-lg shadow border p-6 w-full min-w-[700px] border-l-4 border-l-red-500 border-r-4 border-r-blue-500 relative">
        
        <div className="absolute top-0 bottom-0 left-0 w-1 bg-red-500" />
        <div className="absolute top-0 bottom-0 right-0 w-1 bg-blue-500" />
        
        <div className="flex flex-col gap-2 relative w-full">
          {Array.from({ length: rows }).map((_, r) => {
             const isSelected = selectedRows.includes(r);
             
             return (
             <div 
               key={r} 
               className={`flex w-full gap-0.5 relative items-center p-1 rounded transition-colors ${isSelected ? 'bg-blue-50 outline outline-2 outline-blue-200' : 'hover:bg-slate-50'}`}
             >
                <div 
                  className={`w-8 flex-shrink-0 font-mono text-sm cursor-pointer hover:font-bold ${isSelected ? 'text-blue-600 font-bold' : 'text-slate-400'}`}
                  onClick={(e) => toggleRowSelection(r, e.shiftKey)}
                  title="Click to select row, Shift+Click for multiple"
                >
                  {r.toString().padStart(3, '0')}
                </div>
                
                {Array.from({ length: cols }).map((_, c) => {
                   const cell = program.grid[r] && program.grid[r][c];
                   if (!cell) return null;
                   
                   const isPowered = powerFlow[r] && powerFlow[r][c];
                   const wirePowered = (powerFlow[r]?.[c] || (r + 1 < rows && powerFlow[r + 1]?.[c])) && cell.wireDown;
                   
                   return (
                      <DroppableCell key={c} row={r} col={c}>
                         {r < rows - 1 && (
                            <WireDownConnector 
                               isActive={cell.wireDown || false}
                               isPowered={wirePowered || false}
                               onToggle={() => toggleWire(r, c)}
                            />
                         )}
                         {cell.element && (
                            <RenderElement 
                               element={cell.element} 
                               powerFlow={isPowered} 
                               ioTable={ioTable}
                               onDelete={() => deleteElement({ row: r, col: c })}
                               onEdit={() => openParameterModal('edit', cell.element!.type, { row: r, col: c }, cell.element!.tag, cell.element!.presetTime)}
                            />
                         )}
                      </DroppableCell>
                   );
                })}
             </div>
          )})}
        </div>
      </div>
    </div>
  );
}
