import React, { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Cell
} from "recharts";
import { SchoolData } from "../types";
import { cn } from "../lib/utils";
import { Info, AlertCircle } from "lucide-react";

interface EvolutionaryOverlapProps {
  schools: SchoolData[];
}

export default function EvolutionaryOverlap({ schools }: EvolutionaryOverlapProps) {
  const [subject, setSubject] = useState<"lp" | "mat">("lp");

  const data = schools.map(s => {
    const val2 = subject === "lp" ? s.year2.lp : s.year2.mat;
    const val5 = subject === "lp" ? s.year5.lp : s.year5.mat;
    const efficiency = (val5 / val2) * 100;
    
    return {
      name: s.name,
      year2: val2,
      year5: val5,
      efficiency: efficiency.toFixed(1),
      isCritical: efficiency < 70
    };
  });

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm mt-8 chart-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold">Sobreposição Evolutiva: 2º Ano vs 5º Ano</h3>
          <p className="text-sm text-gray-500">Visualização do 'vazio' pedagógico e retenção de potencial</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl no-print">
          <button 
            onClick={() => setSubject("lp")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all",
              subject === "lp" ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
            )}
          >
            Língua Portuguesa
          </button>
          <button 
            onClick={() => setSubject("mat")}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all",
              subject === "mat" ? "bg-white text-blue-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
            )}
          >
            Matemática
          </button>
        </div>
      </div>

      <div className="h-[500px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 100 }}
            barGap={-20} // Overlap bars
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              interval={0} 
              height={120}
              tick={{ fontSize: 10, fontWeight: 500, fill: '#6B7280' }}
            />
            <YAxis 
              domain={[0, 10]} 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: 'transparent' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100 min-w-[200px]">
                      <p className="font-bold text-gray-900 mb-2">{d.name}</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Potencial (2º Ano):</span>
                          <span className="font-bold text-gray-400">{d.year2}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Mantido (5º Ano):</span>
                          <span className={cn("font-bold", subject === "lp" ? "text-green-600" : "text-blue-600")}>{d.year5}</span>
                        </div>
                        <div className="pt-2 border-t border-gray-50 flex justify-between items-center">
                          <span className="text-xs font-bold text-gray-400 uppercase">Eficiência de Ciclo:</span>
                          <span className={cn("text-sm font-black", d.isCritical ? "text-red-600" : "text-green-600")}>
                            {d.efficiency}%
                          </span>
                        </div>
                        {d.isCritical && (
                          <div className="mt-2 flex items-center gap-1 bg-red-50 text-red-600 px-2 py-1 rounded text-[10px] font-black uppercase tracking-widest">
                            <AlertCircle size={12} />
                            Retenção Crítica
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
            <Bar 
              dataKey="year2" 
              name="Potencial Máximo (2º Ano)" 
              fill="#E5E7EB" 
              radius={[4, 4, 0, 0]} 
              barSize={24}
            />
            <Bar 
              dataKey="year5" 
              name={`Mantido (5º Ano - ${subject.toUpperCase()})`} 
              fill={subject === "lp" ? "#10B981" : "#3B82F6"} 
              radius={[4, 4, 0, 0]} 
              barSize={24}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
          <div className="flex items-center gap-2 text-gray-700 font-bold text-sm mb-3">
            <Info size={18} />
            Como ler este gráfico?
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            A barra cinza ao fundo representa o desempenho atingido pela escola no 2º ano (Potencial). A barra colorida à frente mostra o desempenho no 5º ano. O <span className="font-bold">espaço vazio</span> entre o topo da barra cinza e a colorida representa a regressão pedagógica. Escolas com barras de alturas próximas possuem alta eficiência de retenção.
          </p>
        </div>
        <div className="p-6 bg-red-50 rounded-2xl border border-red-100">
          <div className="flex items-center gap-2 text-red-700 font-bold text-sm mb-3">
            <AlertCircle size={18} />
            Alerta de Retenção
          </div>
          <p className="text-xs text-red-600 leading-relaxed">
            Unidades com <span className="font-bold">Eficiência de Ciclo inferior a 70%</span> são marcadas como 'Retenção Crítica'. Isso indica que mais de 30% do aprendizado consolidado na alfabetização foi perdido ou não evoluiu para as competências complexas do final do ciclo fundamental I.
          </p>
        </div>
      </div>
    </div>
  );
}
