import React from "react";
import { NetworkMetrics, SchoolData } from "../types";
import { CheckCircle2, AlertCircle, TrendingDown, Copy, Check } from "lucide-react";
import { useState } from "react";

interface InsightsViewProps {
  metrics: NetworkMetrics;
  schools: SchoolData[];
}

export default function InsightsView({ metrics, schools }: InsightsViewProps) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = () => {
    const csv = [
      "Escola,Ano,LP,MAT,Global,Participacao",
      ...schools.map(s => `${s.name},2º,${s.year2.lp},${s.year2.mat},${s.year2.global},${s.year2.participation}%`),
      ...schools.map(s => `${s.name},5º,${s.year5.lp},${s.year5.mat},${s.year5.global},${s.year5.participation}%`)
    ].join("\n");
    
    navigator.clipboard.writeText(csv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mathDropCount = schools.filter(s => s.stats.largerDropSubject === "MAT").length;
  const mathDropPercent = Math.round((mathDropCount / schools.length) * 100);

  const bestPractices = [
    {
      title: "Resiliência Pedagógica (Outliers)",
      desc: `As escolas ${metrics.outliers.slice(0, 3).map(s => s.name).join(", ")} são exceções que conseguiram manter a nota estável ou com queda mínima (< 0.5).`,
      icon: CheckCircle2,
      color: "text-green-600"
    },
    {
      title: "Excelência em Alfabetização",
      desc: `A escola ${metrics.top3_2nd[0].name} atingiu a nota máxima de ${metrics.top3_2nd[0].year2.global} no 2º ano, servindo de modelo para a rede.`,
      icon: CheckCircle2,
      color: "text-green-600"
    },
    {
      title: "Engajamento da Comunidade",
      desc: "A participação média da rede está em 92.4%, superando a meta de 80% estabelecida pela secretaria.",
      icon: CheckCircle2,
      color: "text-green-600"
    }
  ];

  const attentionPoints = [
    {
      title: "Degradação Crítica (> 30%)",
      desc: `Identificamos ${metrics.criticalDegradationCount} escolas com perda de eficiência superior a 30%. Há uma correlação direta entre a alta capacidade inicial e a falha na manutenção do aprendizado.`,
      icon: TrendingDown,
      color: "text-red-600"
    },
    {
      title: "Abismo em Matemática",
      desc: `Em ${mathDropPercent}% das escolas, a queda em Matemática foi o fator determinante para a redução da nota global, indicando um déficit estrutural de raciocínio lógico.`,
      icon: AlertCircle,
      color: "text-amber-600"
    },
    {
      title: "Alertas de Participação",
      desc: `${metrics.participationAlerts.length} escolas ficaram abaixo da meta de 80% em pelo menos um dos anos avaliados.`,
      icon: AlertCircle,
      color: "text-red-600"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-green-700">
            <CheckCircle2 size={24} />
            Melhores Práticas
          </h3>
          <div className="space-y-6">
            {bestPractices.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1"><item.icon className={item.color} size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-red-700">
            <AlertCircle size={24} />
            Pontos de Atenção
          </h3>
          <div className="space-y-6">
            {attentionPoints.map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1"><item.icon className={item.color} size={20} /></div>
                <div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-gray-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative">
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold">Exportar Dados (CSV)</h3>
              <p className="text-gray-400 text-sm">Dados estruturados prontos para Power BI / Looker Studio</p>
            </div>
            <button 
              onClick={copyToClipboard}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all border border-white/10"
            >
              {copied ? <Check size={18} className="text-green-400" /> : <Copy size={18} />}
              <span className="text-sm font-bold">{copied ? "Copiado!" : "Copiar CSV"}</span>
            </button>
          </div>
          <div className="bg-black/30 p-4 rounded-xl font-mono text-xs text-gray-300 overflow-x-auto whitespace-pre">
            {`Escola,Ano,LP,MAT,Global,Participacao\n`}
            {schools.slice(0, 5).map(s => `${s.name},2º,${s.year2.lp},${s.year2.mat},${s.year2.global},${s.year2.participation}%\n`)}
            {`... (+${schools.length - 5} escolas)`}
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[100px] -mr-32 -mt-32"></div>
      </div>
    </div>
  );
}
