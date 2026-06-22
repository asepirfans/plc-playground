"use client";

import { useDraggable } from "@dnd-kit/core";
import { ElementType } from "@/lib/plc/types";

const PALETTE_ITEMS: { type: ElementType; label: string; symbol: string }[] = [
  { type: "NO_CONTACT", label: "NO Contact", symbol: "┤ ├" },
  { type: "NC_CONTACT", label: "NC Contact", symbol: "┤/├" },
  { type: "OUTPUT_COIL", label: "Output Coil", symbol: "( )" },
  { type: "SET_COIL", label: "Set Coil", symbol: "(S)" },
  { type: "RESET_COIL", label: "Reset Coil", symbol: "(R)" },
  { type: "TON_COIL", label: "Timer (TON)", symbol: "[TON]" },
  { type: "TON_CONTACT", label: "Timer Contact", symbol: "┤T├" },
  { type: "WIRE", label: "Wire (H)", symbol: "───" },
];

function DraggableItem({ type, label, symbol }: { type: ElementType; label: string; symbol: string }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette-${type}`,
    data: { type },
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className={`p-3 border rounded mb-2 bg-white flex items-center justify-between cursor-grab hover:bg-slate-50 transition-colors ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <span className="font-mono font-bold text-lg">{symbol}</span>
      <span className="text-sm text-slate-600">{label}</span>
    </div>
  );
}

export function ElementPalette() {
  return (
    <div className="w-64 border-r bg-slate-100 p-4 h-full flex flex-col">
      <h3 className="font-bold text-slate-800 mb-4">Elements</h3>
      <div className="flex-1 overflow-y-auto">
        {PALETTE_ITEMS.map((item) => (
          <DraggableItem key={item.type} {...item} />
        ))}
      </div>
    </div>
  );
}
