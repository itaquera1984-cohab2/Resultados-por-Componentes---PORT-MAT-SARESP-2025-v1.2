import React, { useState } from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface KPICardProps {
  title: string;
  value: string | number;
  target: string | number;
  icon: LucideIcon;
  color: "green" | "red" | "blue" | "yellow";
  inverse?: boolean;
  tooltipTitle?: string;
  tooltipItems?: { name: string; value: string | number }[];
}

export default function KPICard({ 
  title, 
  value, 
  target, 
  icon: Icon, 
  color, 
  inverse,
  tooltipTitle,
  tooltipItems
}: KPICardProps) {
  const [isHovered, setIsHovered] = useState(false);

  const colors = {
    green: "bg-green-50 text-green-600 border-green-100",
    red: "bg-red-50 text-red-600 border-red-100",
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    yellow: "bg-yellow-50 text-yellow-600 border-yellow-100",
  };

  const iconColors = {
    green: "bg-green-600",
    red: "bg-red-600",
    blue: "bg-blue-600",
    yellow: "bg-yellow-600",
  };

  return (
    <div 
      className="relative bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isHovered && tooltipItems && tooltipItems.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute z-[100] top-full left-0 mt-2 w-72 bg-slate-900 text-white p-4 rounded-xl shadow-2xl border border-slate-800 pointer-events-none"
          >
            {tooltipTitle && (
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 border-b border-slate-800 pb-2">
                {tooltipTitle}
              </p>
            )}
            <div className="space-y-2 max-h-64 overflow-y-auto custom-scrollbar pr-1">
              {tooltipItems.map((item, i) => (
                <div key={i} className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-300 truncate mr-2">{item.name}</span>
                  <span className="font-bold text-red-400 whitespace-nowrap">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="absolute -top-2 left-6 w-4 h-4 bg-slate-900 rotate-45 border-l border-t border-slate-800"></div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex justify-between items-start mb-4">
        <div className={cn("p-2 rounded-xl text-white", iconColors[color])}>
          <Icon size={20} />
        </div>
        <div className={cn("px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider border", colors[color])}>
          Meta: {target}
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h2 className="text-3xl font-black tracking-tight">{value}</h2>
      </div>
    </div>
  );
}
