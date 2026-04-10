import React, { useState } from "react";
import { SchoolData } from "../types";
import { cn } from "../lib/utils";
import { ArrowUpDown, AlertTriangle } from "lucide-react";

interface RankingTableProps {
  schools: SchoolData[];
}

export default function RankingTable({ schools }: RankingTableProps) {
  const [year, setYear] = useState<2 | 5>(2);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const getScoreColor = (score: number) => {
    if (score >= 6) return "text-green-600 bg-green-50 border-green-100";
    if (score >= 4) return "text-amber-600 bg-amber-50 border-amber-100";
    return "text-red-600 bg-red-50 border-red-100";
  };

  const sortedSchools = React.useMemo(() => {
    let items = [...schools];
    if (sortConfig !== null) {
      items.sort((a, b) => {
        const aVal = year === 2 ? (a.year2 as any)[sortConfig.key] : (a.year5 as any)[sortConfig.key];
        const bVal = year === 2 ? (b.year2 as any)[sortConfig.key] : (b.year5 as any)[sortConfig.key];
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return items;
  }, [schools, sortConfig, year]);

  const requestSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'desc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold">Ranking e Disparidades</h3>
          <p className="text-sm text-gray-500">Análise detalhada por escola e etapa</p>
        </div>
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button onClick={() => setYear(2)} className={cn("px-4 py-2 rounded-lg text-sm font-bold transition-all", year === 2 ? "bg-white text-green-700 shadow-sm" : "text-gray-500")}>2º Ano</button>
          <button onClick={() => setYear(5)} className={cn("px-4 py-2 rounded-lg text-sm font-bold transition-all", year === 5 ? "bg-white text-green-700 shadow-sm" : "text-gray-500")}>5º Ano</button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50">
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Escola</th>
              <th onClick={() => requestSort('lp')} className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 cursor-pointer hover:text-gray-600">
                <div className="flex items-center gap-2">LP <ArrowUpDown size={14} /></div>
              </th>
              <th onClick={() => requestSort('mat')} className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 cursor-pointer hover:text-gray-600">
                <div className="flex items-center gap-2">MAT <ArrowUpDown size={14} /></div>
              </th>
              <th onClick={() => requestSort('global')} className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400 cursor-pointer hover:text-gray-600">
                <div className="flex items-center gap-2">Global <ArrowUpDown size={14} /></div>
              </th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Gap (LP-MAT)</th>
              <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-400">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sortedSchools.map((school) => {
              const data = year === 2 ? school.year2 : school.year5;
              const gap = Math.abs(data.lp - data.mat).toFixed(1);
              const isHighGap = parseFloat(gap) > 1.5;

              return (
                <tr key={school.name} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-gray-900">{school.name}</td>
                  <td className="px-6 py-4">
                    <span className={cn("px-3 py-1 rounded-full text-sm font-bold border", getScoreColor(data.lp))}>
                      {data.lp.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-3 py-1 rounded-full text-sm font-bold border", getScoreColor(data.mat))}>
                      {data.mat.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn("px-3 py-1 rounded-full text-sm font-bold border", getScoreColor(data.global))}>
                      {data.global.toFixed(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={cn("text-sm font-medium", isHighGap ? "text-red-500 font-bold" : "text-gray-500")}>
                        {gap}
                      </span>
                      {isHighGap && <AlertTriangle size={14} className="text-red-500" />}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded",
                      data.global >= 6 ? "bg-green-100 text-green-700" : 
                      data.global >= 4 ? "bg-amber-100 text-amber-700" : 
                      "bg-red-100 text-red-700"
                    )}>
                      {data.global >= 6 ? "Alto" : data.global >= 4 ? "Médio" : "Baixo"}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
