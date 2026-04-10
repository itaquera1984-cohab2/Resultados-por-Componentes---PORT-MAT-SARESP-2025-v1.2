import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  BarChart3, 
  Trophy, 
  Lightbulb, 
  TrendingUp, 
  Users, 
  AlertCircle,
  ChevronRight,
  School,
  Download
} from "lucide-react";
import { schools, calculateMetrics } from "../data";
import { cn } from "../lib/utils";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import KPICard from "./KPICard";
import SubjectChart from "./SubjectChart";
import EvolutionaryOverlap from "./EvolutionaryOverlap";
import RankingTable from "./RankingTable";
import InsightsView from "./InsightsView";
import TransitionAnalysis from "./TransitionAnalysis";
import TranspositionMatrix from "./TranspositionMatrix";

const TABS = [
  { id: "overview", label: "Visão Geral", icon: LayoutDashboard },
  { id: "performance", label: "Desempenho", icon: BarChart3 },
  { id: "transition", label: "Transição", icon: TrendingUp },
  { id: "ranking", label: "Ranking", icon: Trophy },
  { id: "insights", label: "Insights", icon: Lightbulb },
];

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const metrics = useMemo(() => calculateMetrics(), []);

  const handleGeneratePDF = async () => {
    setIsGeneratingPDF(true);
    const doc = new jsPDF('p', 'pt', 'a4');
    const element = document.querySelector('#dashboard-container') as HTMLElement;

    if (!element) {
      setIsGeneratingPDF(false);
      return;
    }

    // Temporarily show the consolidated report and hide the interactive UI
    const reportElement = document.querySelector('#consolidated-report') as HTMLElement;
    const noPrintElements = document.querySelectorAll('.no-print');
    
    if (reportElement) {
      reportElement.classList.remove('hidden');
      reportElement.classList.remove('print:block');
    }
    noPrintElements.forEach(el => (el as HTMLElement).style.display = 'none');

    try {
      await doc.html(element, {
        callback: function(doc) {
          doc.save('Relatorio_Intervencao_Pinda_2026.pdf');
          setIsGeneratingPDF(false);
          // Restore state
          if (reportElement) {
            reportElement.classList.add('hidden');
            reportElement.classList.add('print:block');
          }
          noPrintElements.forEach(el => (el as HTMLElement).style.display = '');
        },
        margin: [20, 20, 20, 20],
        autoPaging: 'text',
        x: 0,
        y: 0,
        width: 550,
        windowWidth: 1200,
        html2canvas: {
          useCORS: true,
          logging: false,
          scale: 0.8
        }
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      setIsGeneratingPDF(false);
      if (reportElement) {
        reportElement.classList.add('hidden');
        reportElement.classList.add('print:block');
      }
      noPrintElements.forEach(el => (el as HTMLElement).style.display = '');
    }
  };

  return (
    <div id="dashboard-container" className="min-h-screen bg-[#F8F9FA] text-[#1A1A1A] font-sans selection:bg-green-100">
      {/* Institutional Header */}
      <div className="w-full px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between bg-white border-b border-slate-200 print-header">
        <div className="flex items-center w-32">
          <img 
            alt="Prefeitura Municipal de Pindamonhangaba" 
            src="/brasao.png" 
            style={{ height: "85px", width: "auto", objectFit: "contain" }} 
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="flex flex-col justify-center flex-1 px-4 text-center">
          <div className="inline-flex flex-col items-center">
            <p style={{ fontFamily: "sans-serif", fontSize: "14px", color: "rgb(100, 116, 139)", letterSpacing: "1px", margin: "0px", fontWeight: 600 }}>
              PREFEITURA MUNICIPAL DE PINDAMONHANGABA
            </p>
            <h1 style={{ fontFamily: "sans-serif", fontSize: "28px", fontWeight: "bold", color: "rgb(30, 41, 59)", margin: "0px", lineHeight: 1.2 }}>
              Secretaria Municipal de Educação
            </h1>
            <p style={{ fontFamily: "sans-serif", fontSize: "16px", color: "rgb(71, 85, 105)", margin: "4px 0px 0px" }}>
              Dashboard de Intervenção Pedagógica — Ciclo Estratégico 2026
            </p>
          </div>
        </div>

        <div className="flex items-center justify-end w-32">
          <img 
            alt="Logo PIPA/HCC" 
            src="/LOGO%20EMPRESA.png" 
            style={{ height: "85px", width: "auto", objectFit: "contain" }} 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4 no-print tabs-list">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-1 bg-gray-100/50 p-1 rounded-xl">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  activeTab === tab.id 
                    ? "bg-white text-green-700 shadow-sm" 
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-200/50"
                )}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8 main-content">
        <div className="print:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="no-print"
            >
              {activeTab === "overview" && (
                <div className="space-y-8">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-bold text-slate-800">Indicadores de Desempenho</h2>
                    <button 
                      id="btn-gerar-relatorio"
                      onClick={handleGeneratePDF}
                      disabled={isGeneratingPDF}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold rounded-lg transition-all shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg xmlns="http://www.w3.org/2000/center" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-down">
                        <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"></path>
                        <path d="M14 2v5a1 1 0 0 0 1 1h5"></path>
                        <path d="M12 18v-6"></path>
                        <path d="m9 15 3 3 3-3"></path>
                      </svg>
                      {isGeneratingPDF ? "Gerando PDF..." : "Relatório PDF"}
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <KPICard 
                      title="Média Global (2º Ano)" 
                      value={metrics.avg2.global} 
                      target={6.0}
                      icon={TrendingUp}
                      color="green"
                    />
                    <KPICard 
                      title="Média Global (5º Ano)" 
                      value={metrics.avg5.global} 
                      target={6.0}
                      icon={TrendingUp}
                      color="green"
                    />
                    <KPICard 
                      title="Participação Média" 
                      value="92.4%" 
                      target="80%"
                      icon={Users}
                      color="blue"
                    />
                    <KPICard 
                      title="Escolas em Alerta" 
                      value={metrics.participationAlerts.length} 
                      target={0}
                      icon={AlertCircle}
                      color="red"
                      inverse
                      tooltipTitle="Atenção: Unidades com Maior Degradação (Top 10)"
                      tooltipItems={metrics.top10Drops.map(s => ({
                        name: s.name,
                        value: `-${s.stats.deltaAbsolute} pts`
                      }))}
                    />
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Trophy className="text-yellow-500" size={20} />
                        Top 3 Escolas - 2º Ano
                      </h3>
                      <div className="space-y-4">
                        {metrics.top3_2nd.map((school, i) => (
                          <div key={school.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-4">
                              <span className="text-2xl font-black text-gray-300">0{i+1}</span>
                              <span className="font-semibold">{school.name}</span>
                            </div>
                            <span className="text-green-600 font-bold">{school.year2.global}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                        <Trophy className="text-yellow-500" size={20} />
                        Top 3 Escolas - 5º Ano
                      </h3>
                      <div className="space-y-4">
                        {metrics.top3_5th.map((school, i) => (
                          <div key={school.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-4">
                              <span className="text-2xl font-black text-gray-300">0{i+1}</span>
                              <span className="font-semibold">{school.name}</span>
                            </div>
                            <span className="text-green-600 font-bold">{school.year5.global}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "performance" && (
                <div className="space-y-8">
                  <SubjectChart schools={schools} />
                  <EvolutionaryOverlap schools={schools} />
                </div>
              )}
              {activeTab === "transition" && <TransitionAnalysis schools={schools} metrics={metrics} />}
              {activeTab === "ranking" && <RankingTable schools={schools} />}
              {activeTab === "insights" && <InsightsView metrics={metrics} schools={schools} />}
            </motion.div>
          </AnimatePresence>

          {/* Print-only Consolidated View */}
          <div id="consolidated-report" className="hidden print:block space-y-12">
            {/* Report Header Title */}
            <div className="text-center border-b-2 border-slate-800 pb-6">
              <h1 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Relatório de Intervenção Pedagógica</h1>
              <p className="text-slate-500 font-medium mt-2">Secretaria Municipal de Educação — Ciclo Estratégico 2026</p>
            </div>

            {/* KPIs Section */}
            <section className="card p-6">
              <h2 className="text-xl font-bold mb-6 border-l-4 border-slate-800 pl-4">1. Indicadores de Desempenho (Visão Geral)</h2>
              <div className="grid grid-cols-4 gap-4">
                <KPICard title="Média Global (2º Ano)" value={metrics.avg2.global} target={6.0} icon={TrendingUp} color="green" />
                <KPICard title="Média Global (5º Ano)" value={metrics.avg5.global} target={6.0} icon={TrendingUp} color="green" />
                <KPICard title="Participação Média" value="92.4%" target="80%" icon={Users} color="blue" />
                <KPICard title="Escolas em Alerta" value={metrics.participationAlerts.length} target={0} icon={AlertCircle} color="red" />
              </div>
            </section>

            {/* Performance Section - Focus on Evolutionary Overlap */}
            <section className="page-break chart-container p-6">
              <h2 className="text-xl font-bold mb-6 border-l-4 border-slate-800 pl-4">2. Análise de Retenção (Sobreposição Evolutiva)</h2>
              <div className="space-y-6">
                <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-200 pl-4">
                  Visualização do 'vazio' pedagógico: Comparativo entre o potencial consolidado no 2º ano e a manutenção desse aprendizado no 5º ano.
                </p>
                <EvolutionaryOverlap schools={schools} />
              </div>
            </section>

            {/* Transition Section - Focus on Transposition Matrix */}
            <section className="page-break chart-container p-6">
              <h2 className="text-xl font-bold mb-6 border-l-4 border-slate-800 pl-4">3. Matriz de Transposição (Gap Pedagógico)</h2>
              <div className="space-y-6">
                <p className="text-sm text-slate-600 leading-relaxed italic border-l-2 border-slate-200 pl-4">
                  Identificação de assimetrias entre Língua Portuguesa e Matemática. Unidades com alerta laranja indicam que a queda em Matemática é superior à de Português.
                </p>
                <TranspositionMatrix schools={schools} />
              </div>
            </section>

            {/* Summary Insights */}
            <section className="page-break card p-6">
              <h2 className="text-xl font-bold mb-6 border-l-4 border-slate-800 pl-4">4. Diagnóstico e Recomendações</h2>
              <div className="grid grid-cols-2 gap-8">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                  <h3 className="text-sm font-bold text-slate-700 uppercase mb-2">Pontos Críticos</h3>
                  <ul className="text-xs space-y-2 text-slate-600">
                    <li>• {metrics.criticalDegradationCount} escolas com perda de eficiência superior a 30%.</li>
                    <li>• Gap estrutural identificado na transição para o Ciclo II.</li>
                  </ul>
                </div>
                <div className="p-4 bg-slate-900 text-white rounded-xl">
                  <h3 className="text-sm font-bold mb-2">Diretriz de Intervenção</h3>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Priorizar reforço em Matemática nas unidades com maior delta negativo e replicar estratégias de alfabetização das escolas de alto desempenho.
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <footer className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-6 items-center border-t border-slate-200 pt-6 mt-8 mb-4 print-footer">
        <div className="hidden md:block"></div>

        <div className="text-center">
          <p className="text-xs tracking-wide text-slate-500 leading-relaxed mx-auto">
            <span className="font-bold text-slate-700 whitespace-nowrap">PIPA Voice AI: Tecnologia a serviço da equidade e da redução de desigualdades na alfabetização.</span>
            <span className="block mt-1 font-light text-slate-500">Desenvolvido por HENRIQUE MORAIS © 2026 - vPlus</span>
          </p>
        </div>

        <div className="flex items-center justify-center md:justify-end">
          <img 
            alt="Logo Empresa" 
            className="h-10 w-auto opacity-90 hover:opacity-100 transition-opacity" 
            src="/LOGO%20EMPRESA.png"
            referrerPolicy="no-referrer"
          />
        </div>
      </footer>
    </div>
  );
}
