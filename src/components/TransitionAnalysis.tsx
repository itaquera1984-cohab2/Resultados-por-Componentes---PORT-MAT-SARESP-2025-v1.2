import React from "react";
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine,
  Cell,
  LineChart,
  Line,
  Legend
} from "recharts";
import { SchoolData, NetworkMetrics } from "../types";
import { AlertCircle, TrendingDown, Info, ArrowDownRight, BookOpen, Calculator } from "lucide-react";
import TranspositionMatrix from "./TranspositionMatrix";

interface TransitionAnalysisProps {
  schools: SchoolData[];
  metrics: NetworkMetrics;
}

export default function TransitionAnalysis({ schools, metrics }: TransitionAnalysisProps) {
  const scatterData = schools.map(s => ({
    name: s.name,
    x: s.year2.global,
    y: s.year5.global,
    drop: s.stats.deltaAbsolute,
  }));

  // Data for Slope Chart (Top 10 drops)
  const slopeData = [...schools]
    .sort((a, b) => b.stats.deltaAbsolute - a.stats.deltaAbsolute)
    .slice(0, 10)
    .map(s => ({
      name: s.name,
      "2º Ano": s.year2.global,
      "5º Ano": s.year5.global,
    }));

  return (
    <div className="space-y-8">
      {/* Top Section: Scatter + Storytelling */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-100 shadow-sm chart-container">
          <div className="mb-6">
            <h3 className="text-xl font-bold">Análise de Perda (Dispersão)</h3>
            <p className="text-sm text-gray-500">Correlação entre desempenho inicial (2º ano) e final (5º ano)</p>
          </div>
          
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F1F1" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Nota 2º Ano" 
                  unit="" 
                  domain={[4, 10]}
                  label={{ value: 'Nota 2º Ano', position: 'insideBottom', offset: -10 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Nota 5º Ano" 
                  unit="" 
                  domain={[4, 10]}
                  label={{ value: 'Nota 5º Ano', angle: -90, position: 'insideLeft' }}
                />
                <ZAxis type="number" range={[100, 100]} />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-white p-4 rounded-xl shadow-xl border border-gray-100">
                          <p className="font-bold text-gray-900 mb-1">{data.name}</p>
                          <div className="space-y-1 text-sm">
                            <p className="text-gray-500">2º Ano: <span className="font-bold text-gray-900">{data.x}</span></p>
                            <p className="text-gray-500">5º Ano: <span className="font-bold text-gray-900">{data.y}</span></p>
                            <p className="text-red-500 font-bold">Queda: -{data.drop}</p>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine segment={[{ x: 4, y: 4 }, { x: 10, y: 10 }]} stroke="#E5E7EB" strokeDasharray="5 5" />
                <ReferenceLine y={5.5} stroke="#FEE2E2" strokeWidth={40} strokeOpacity={0.5} />
                
                <Scatter name="Escolas" data={scatterData}>
                  {scatterData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.drop > 2.5 ? '#EF4444' : entry.drop > 1.5 ? '#F59E0B' : '#10B981'} 
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col chart-container">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingDown className="text-red-500" size={24} />
            Diagnóstico Sênior
          </h3>
          <div className="flex-grow space-y-4">
            <div className="p-4 bg-red-50 rounded-xl border border-red-100">
              <p className="text-xs text-red-700 font-bold uppercase tracking-wider mb-2">Degradação Crítica</p>
              <p className="text-sm text-red-800 leading-relaxed">
                <span className="font-black">{metrics.criticalDegradationCount} escolas</span> apresentam perda superior a 30% da eficiência pedagógica. Este abismo indica que a capacidade inicial não está sendo convertida em aprendizado duradouro.
              </p>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              A transição entre o 2º e o 5º ano revela o verdadeiro <span className="font-bold text-gray-900">valor agregado</span>. Quando uma nota 9.0 declina para 5.0, testemunhamos uma falha na manutenção do aprendizado complexo.
            </p>
          </div>
          
          <div className="mt-8 pt-8 border-t border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Gap Médio da Rede</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-red-600">-{metrics.avgDrop}</span>
              <span className="text-gray-400 font-medium">pontos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Section: Slope Chart + Component Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm chart-container">
          <div className="mb-6">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <ArrowDownRight className="text-red-500" size={20} />
              Gráfico de Inclinação (Slope)
            </h3>
            <p className="text-sm text-gray-500">Top 10 escolas com maior inclinação negativa de desempenho</p>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={slopeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
                <XAxis dataKey="name" hide />
                <YAxis domain={[4, 10]} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="2º Ano" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="5º Ano" stroke="#EF4444" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm chart-container">
            <h4 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Calculator size={16} />
              Crítico: Matemática
            </h4>
            <div className="space-y-3">
              {metrics.matGapCritical.map(s => (
                <div key={s.name} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 truncate mr-2">{s.name}</span>
                  <span className="font-bold text-red-500">-{s.stats.matDrop}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm chart-container">
            <h4 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-4 flex items-center gap-2">
              <BookOpen size={16} />
              Crítico: Português
            </h4>
            <div className="space-y-3">
              {metrics.lpGapCritical.map(s => (
                <div key={s.name} className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 truncate mr-2">{s.name}</span>
                  <span className="font-bold text-red-500">-{s.stats.lpDrop}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Module: Transposition Matrix */}
      <TranspositionMatrix schools={schools} />

      {/* Priority Alerts Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-red-50/30">
          <h3 className="text-xl font-bold text-red-900 flex items-center gap-2">
            <AlertCircle size={24} />
            Alerta Prioritário: Intervenção Urgente
          </h3>
          <p className="text-sm text-red-700/70">Escolas com as maiores quedas absolutas e perda de eficiência</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Escola</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Nota 2º Ano</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Nota 5º Ano</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Delta Absoluto</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-gray-400">Perda de Eficiência</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {metrics.priorityInterventions.map((school) => (
                <tr key={school.name} className="hover:bg-red-50/20 transition-colors">
                  <td className="px-6 py-4 font-bold text-gray-900">{school.name}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{school.year2.global}</td>
                  <td className="px-6 py-4 text-gray-600 font-medium">{school.year5.global}</td>
                  <td className="px-6 py-4">
                    <span className="text-red-600 font-black">-{school.stats.deltaAbsolute}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-grow bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-red-500 h-full rounded-full" 
                          style={{ width: `${school.stats.efficiencyLossPercent}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-red-500">{school.stats.efficiencyLossPercent}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
