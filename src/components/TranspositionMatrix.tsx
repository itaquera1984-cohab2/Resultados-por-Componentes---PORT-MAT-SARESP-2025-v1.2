import React, { useState } from "react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  ReferenceLine
} from "recharts";
import { SchoolData } from "../types";
import { cn } from "../lib/utils";
import { Info, Search } from "lucide-react";

interface TranspositionMatrixProps {
  schools: SchoolData[];
}

export default function TranspositionMatrix({ schools }: TranspositionMatrixProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSchools = schools.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const data = filteredSchools.map(s => ({
    name: s.name,
    lpDelta: -s.stats.lpDrop,
    matDelta: s.stats.matDrop,
    rawLp: s.stats.lpDrop,
    rawMat: s.stats.matDrop,
    isMatCritical: s.stats.matDrop > s.stats.lpDrop
  }));

  const getInsight = (school: SchoolData) => {
    const lp = school.stats.lpDrop;
    const mat = school.stats.matDrop;
    if (mat > lp && lp > 0) {
      const diff = (((mat - lp) / lp) * 100).toFixed(0);
      return `Nesta unidade, a perda de proficiência em Matemática foi ${diff}% superior à de Língua Portuguesa, indicando que o gap não é de leitura, mas de raciocínio lógico.`;
    } else if (mat > lp) {
      return `Nesta unidade, a Matemática apresenta uma queda crítica enquanto a Língua Portuguesa manteve maior estabilidade.`;
    }
    return `Nesta unidade, a queda em Língua Portuguesa foi predominante ou equivalente à de Matemática.`;
  };

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm chart-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold">Matriz de Transposição: O Abismo entre Ciclos</h3>
          <p className="text-sm text-gray-500">Comparativo de Delta (Queda) por Disciplina</p>
        </div>
        
        <div className="relative w-full md:w-64 no-print">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Buscar escola..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-500 transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 h-[600px] overflow-y-auto pr-4 custom-scrollbar">
          <ResponsiveContainer width="100%" height={Math.max(600, data.length * 40)}>
            <BarChart
              layout="vertical"
              data={data}
              margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
              stackOffset="sign"
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F1F1" />
              <XAxis type="number" hide domain={[-10, 10]} />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false}
                tick={{ fontSize: 11, fontWeight: 600, fill: '#374151' }}
                width={120}
              />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    const schoolObj = schools.find(s => s.name === d.name);
                    
                    if (!schoolObj) return null;

                    return (
                      <div key={`tooltip-${d.name}`} className="bg-white p-4 rounded-xl shadow-xl border border-gray-100 max-w-xs">
                        <p className="font-bold text-gray-900 mb-2">{d.name}</p>
                        <div className="space-y-1 text-xs mb-3">
                          <p className="flex justify-between">
                            <span className="text-gray-500">Queda LP:</span>
                            <span className="font-bold text-gray-900">-{d.rawLp.toFixed(1)}</span>
                          </p>
                          <p className="flex justify-between">
                            <span className="text-gray-500">Queda MAT:</span>
                            <span className="font-bold text-gray-900">-{d.rawMat.toFixed(1)}</span>
                          </p>
                        </div>
                        <p className="text-[10px] leading-relaxed text-gray-600 bg-gray-50 p-2 rounded-lg italic">
                          {getInsight(schoolObj)}
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <ReferenceLine x={0} stroke="#000" strokeWidth={1} />
              <Bar dataKey="lpDelta" name="Delta LP" stackId="stack" radius={[4, 0, 0, 4]} isAnimationActive={false}>
                {data.map((entry) => (
                  <Cell key={`cell-lp-${entry.name}`} fill="#10B981" fillOpacity={0.8} />
                ))}
              </Bar>
              <Bar dataKey="matDelta" name="Delta MAT" stackId="stack" radius={[0, 4, 4, 0]} isAnimationActive={false}>
                {data.map((entry) => (
                  <Cell key={`cell-mat-${entry.name}`} fill={entry.isMatCritical ? "#F97316" : "#3B82F6"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-6">
          <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Legenda da Matriz</h4>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-[#10B981] rounded"></div>
                <span className="text-sm font-medium text-gray-600">Queda em Português (Esquerda)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-[#3B82F6] rounded"></div>
                <span className="text-sm font-medium text-gray-600">Queda em Matemática (Direita)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 bg-[#F97316] rounded animate-pulse"></div>
                <span className="text-sm font-bold text-orange-600">Alerta: Queda MAT {">"} LP</span>
              </div>
            </div>
          </div>

          <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100">
            <div className="flex items-center gap-2 text-blue-700 font-bold text-sm mb-3">
              <Info size={18} />
              Nota Técnica
            </div>
            <p className="text-xs text-blue-600 leading-relaxed">
              O gráfico divergente permite visualizar a assimetria entre as disciplinas. Barras que se estendem mais para a direita (Matemática) indicam que a escola está perdendo a capacidade de desenvolver o raciocínio lógico-formal, mesmo que mantenha níveis aceitáveis de leitura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
