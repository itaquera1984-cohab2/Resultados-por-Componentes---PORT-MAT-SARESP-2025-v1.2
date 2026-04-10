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

interface SubjectChartProps {
  schools: SchoolData[];
}

export default function SubjectChart({ schools }: SubjectChartProps) {
  const [year, setYear] = useState<2 | 5>(2);

  const data = schools.map(s => ({
    name: s.name,
    lp: year === 2 ? s.year2.lp : s.year5.lp,
    mat: year === 2 ? s.year2.mat : s.year5.mat,
  }));

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm chart-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="text-xl font-bold">Desempenho por Disciplina</h3>
          <p className="text-sm text-gray-500">Comparativo entre Língua Portuguesa e Matemática</p>
        </div>
        
        <div className="flex bg-gray-100 p-1 rounded-xl no-print">
          <button 
            onClick={() => setYear(2)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all",
              year === 2 ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
            )}
          >
            2º Ano
          </button>
          <button 
            onClick={() => setYear(5)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-bold transition-all",
              year === 5 ? "bg-white text-green-700 shadow-sm" : "text-gray-500 hover:text-gray-700"
            )}
          >
            5º Ano
          </button>
        </div>
      </div>

      <div className="h-[500px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 0, bottom: 100 }}
            barGap={8}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />
            <XAxis 
              dataKey="name" 
              angle={-45} 
              textAnchor="end" 
              interval={0} 
              height={120}
              tick={{ fontSize: 10, fontWeight: 500, fill: '#6B7280' }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              domain={[0, 10]} 
              tick={{ fontSize: 12, fill: '#6B7280' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#F9FAFB' }}
              contentStyle={{ 
                borderRadius: '12px', 
                border: 'none', 
                boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                padding: '12px'
              }}
            />
            <Legend verticalAlign="top" align="right" iconType="circle" wrapperStyle={{ paddingBottom: '20px' }} />
            <Bar 
              dataKey="lp" 
              name="Língua Portuguesa" 
              fill="#10B981" 
              radius={[4, 4, 0, 0]} 
              barSize={12}
            />
            <Bar 
              dataKey="mat" 
              name="Matemática" 
              fill="#3B82F6" 
              radius={[4, 4, 0, 0]} 
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
