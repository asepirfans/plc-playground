"use client";

import { useEffect, useState, useRef } from "react";
import { DndContext, DragEndEvent, DragOverlay } from "@dnd-kit/core";
import { ElementPalette } from "./ElementPalette";
import { LadderCanvas } from "./LadderCanvas";
import { SimulationToolbar } from "./SimulationToolbar";
import { IOMonitor } from "./IOMonitor";
import { useLadderStore } from "@/store/useLadderStore";
import { ElementType, Position } from "@/lib/plc/types";
import { ChallengePanel } from "./ChallengePanel";

function ParameterEditDialog() {
  const { parameterModal, closeParameterModal, addElement, inputTags, outputTags } = useLadderStore();
  const [tag, setTag] = useState("");
  const [presetTime, setPresetTime] = useState("3000");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Sync state when modal opens/changes
  useEffect(() => {
    if (parameterModal.isOpen) {
      setTag(parameterModal.mode === "create" ? "" : (parameterModal.tag || ""));
      setPresetTime(parameterModal.presetTime?.toString() || "3000");
      setError("");
      
      // Auto focus and select input
      setTimeout(() => {
        inputRef.current?.focus();
        inputRef.current?.select();
      }, 50);
    }
  }, [parameterModal.isOpen, parameterModal.tag, parameterModal.presetTime, parameterModal.mode]);

  if (!parameterModal.isOpen) return null;

  const isTimerCoil = parameterModal.elementType === "TON_COIL";
  const isTimerContact = parameterModal.elementType === "TON_CONTACT";
  const isCoil = parameterModal.elementType?.includes("COIL");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedTag = tag.toUpperCase().trim();
    if (!formattedTag) {
      setError("Tag name cannot be empty");
      return;
    }

    let parsedPreset: number | undefined;
    if (isTimerCoil) {
      const p = parseInt(presetTime, 10);
      if (isNaN(p) || p < 0) {
        setError("Preset time must be a positive number");
        return;
      }
      parsedPreset = p;
    }

    if (parameterModal.position) {
      addElement(parameterModal.position, {
        type: parameterModal.elementType!,
        tag: formattedTag,
        position: parameterModal.position,
        ...(parsedPreset !== undefined && { presetTime: parsedPreset })
      });
    }
    closeParameterModal();
  };

  // Suggest tags based on element type
  const suggestedTags = isTimerCoil || isTimerContact
    ? ["T0", "T1", "T2", "T3"]
    : isCoil
    ? outputTags
    : inputTags;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <form onSubmit={handleSubmit}>
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-500 to-blue-600 px-6 py-4 text-white">
            <h3 className="font-bold text-lg">
              {parameterModal.mode === "create" ? "Add Component" : "Modify Component"}
            </h3>
            <p className="text-xs text-indigo-100 mt-1">
              Configure parameters for {parameterModal.elementType}
            </p>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 p-3 rounded-lg text-xs font-semibold border border-red-100 flex items-center gap-2">
                <span>⚠️</span> {error}
              </div>
            )}

            {/* Tag Selection */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Tag / Address</label>
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={tag}
                  onChange={(e) => setTag(e.target.value)}
                  className="flex-1 px-3.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 border-slate-300 bg-slate-50 font-mono text-sm uppercase text-slate-950 font-semibold"
                  placeholder="e.g. X0"
                />
                
                {/* Suggestions Dropdown */}
                <select
                  onChange={(e) => {
                    if (e.target.value) setTag(e.target.value);
                  }}
                  value=""
                  className="px-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 border-slate-300 bg-white text-sm text-slate-950 font-semibold"
                >
                  <option value="" disabled className="text-slate-950">Quick Select</option>
                  {suggestedTags.map(t => (
                    <option key={t} value={t} className="text-slate-950 font-mono">{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Preset Time field (Timer Coil only) */}
            {isTimerCoil && (
              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-bold text-slate-800 uppercase tracking-wider">Preset Time (ms)</label>
                <input
                  type="number"
                  value={presetTime}
                  onChange={(e) => setPresetTime(e.target.value)}
                  className="w-full px-3.5 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 border-slate-300 bg-slate-50 font-mono text-sm text-slate-950 font-semibold"
                  placeholder="e.g. 3000"
                />
                <div className="flex gap-1.5 mt-1.5">
                  {["1000", "2000", "3000", "5000", "10000"].map(preset => (
                    <button
                      type="button"
                      key={preset}
                      onClick={() => setPresetTime(preset)}
                      className={`text-[10px] font-bold px-2 py-1 rounded border transition-colors ${
                        presetTime === preset
                          ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-bold"
                          : "bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100"
                      }`}
                    >
                      {parseInt(preset)/1000}s
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-slate-50 border-t flex justify-end gap-2.5">
            <button
              type="button"
              onClick={closeParameterModal}
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-slate-950 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md shadow-indigo-100 hover:shadow-none transition-all"
            >
              Confirm
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function LadderEditor() {
  const { initEngine, addElement, simulationRunning, openParameterModal, currentChallenge } = useLadderStore();
  const [activeDragType, setActiveDragType] = useState<ElementType | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    initEngine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!isMounted) {
    return <div className="h-screen w-screen bg-slate-200 flex items-center justify-center">Loading Editor...</div>;
  }

  const handleDragStart = (event: any) => {
    setActiveDragType(event.active.data.current?.type);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveDragType(null);

    if (over && active.data.current?.type) {
      const type = active.data.current.type as ElementType;
      const { position } = over.data.current as any;
      
      const isCoil = type.includes("COIL");
      const isWire = type.includes("WIRE");
      const isTimer = type === "TON_COIL" || type === "TON_CONTACT";
      
      let defaultTag = "X0";
      if (isCoil) defaultTag = "Y0";
      if (isTimer) defaultTag = "T0";
      if (isWire) defaultTag = "WIRE";

      if (isWire) {
        addElement(position, {
          type,
          tag: 'WIRE',
          position
        });
        return;
      }

      // Open the custom parameter modal instead of window.prompt
      openParameterModal('create', type, position, defaultTag, type === 'TON_COIL' ? 3000 : undefined);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-200">
      <SimulationToolbar />
      <div className="flex flex-1 overflow-hidden">
        <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
          <ElementPalette />
          
          {currentChallenge && <ChallengePanel />}

          <div className="flex-1 relative">
            {simulationRunning && (
               <div className="absolute inset-0 z-50 pointer-events-none border-4 border-green-500 rounded-sm"></div>
            )}
            <LadderCanvas />
          </div>
          
          <DragOverlay>
            {activeDragType ? (
              <div className="p-2 border bg-white shadow-xl rounded opacity-80 scale-105">
                 {activeDragType}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
        
        <IOMonitor />
      </div>
      <ParameterEditDialog />
    </div>
  );
}
