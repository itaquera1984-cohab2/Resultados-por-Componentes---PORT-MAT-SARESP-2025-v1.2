import { SchoolData } from "./types";

const rawData = `Abdias Junior,2º / 5º,9.0 / 7.2,8.7 / 6.8,8.9 / 7.0
Alexandre Machado,2º / 5º,9.6 / 5.8,9.2 / 5.1,9.4 / 5.5
André Franco Montoro,2º / 5º,8.0 / 7.2,6.1 / 6.2,7.1 / 6.7
Angelo Paz,2º / 5º,8.5 / 6.6,7.5 / 6.2,8.0 / 6.4
Arantes Vasques,2º / 5º,9.4 / 7.1,8.3 / 6.1,8.9 / 6.6
Arthur de Andrade,2º / 5º,8.9 / 5.2,8.0 / 4.6,8.5 / 4.9
Augusto Cesar,2º / 5º,8.4 / 7.8,7.2 / 6.6,7.8 / 7.2
Dulce Pedrosa,2º / 5º,10.0 / 8.9,8.6 / 8.4,9.3 / 8.7
Elias Bargis,2º / 5º,7.5 / 5.7,6.3 / 5.2,6.9 / 5.5
Felix Adib,2º / 5º,9.2 / 6.8,7.7 / 6.7,8.5 / 6.8
Francisco de Assis,2º / 5º,9.0 / 6.3,9.3 / 5.9,9.2 / 6.1
Gilda Piorini,2º / 5º,9.2 / 6.1,7.6 / 5.5,8.4 / 5.8
Isabel do Carmo,2º / 5º,9.5 / 7.2,10.0 / 6.7,9.8 / 7.0
João Cesário,2º / 5º,8.4 / 6.6,6.8 / 5.9,7.6 / 6.3
João Kolenda,2º / 5º,8.3 / 5.5,7.9 / 5.0,8.1 / 5.3
Joaquim Pereira,2º / 5º,9.3 / 6.6,9.4 / 5.7,9.4 / 6.2
José Gonçalves (Juquinha),2º / 5º,8.7 / 6.3,8.1 / 5.6,8.4 / 6.0
Julieta Reale,2º / 5º,8.2 / 5.9,8.1 / 5.8,8.2 / 5.9
Lauro Vicente,2º / 5º,9.4 / 6.5,8.7 / 6.0,9.1 / 6.3
Madalena Caltabiano,2º / 5º,7.7 / 6.9,7.7 / 6.0,7.7 / 6.5
Maria Aparecida Camargo,2º / 5º,7.8 / 6.6,6.8 / 6.5,7.3 / 6.5
Maria Helena,2º / 5º,6.8 / 5.6,4.7 / 5.5,5.8 / 5.6
Maria Madureira (Minica),2º / 5º,8.4 / 5.6,8.6 / 5.9,8.5 / 5.8
Maria Zara,2º / 5º,8.9 / 7.3,8.2 / 5.8,8.6 / 6.6
Mario Bonotti,2º / 5º,9.2 / 6.6,8.4 / 6.2,8.8 / 6.4
Mario de Assis,2º / 5º,7.6 / 5.1,6.0 / 4.8,6.8 / 5.0
Moacyr de Almeida,2º / 5º,9.7 / 6.4,8.6 / 5.2,9.2 / 5.8
Odete Corrêa,2º / 5º,8.1 / 6.1,6.8 / 5.4,7.5 / 5.8
Orlando Pires,2º / 5º,8.7 / 6.3,8.6 / 5.3,8.7 / 5.8
Padre Zezinho,2º / 5º,9.5 / 7.3,9.1 / 6.7,9.3 / 7.0`;

// Helper to generate consistent pseudo-random participation based on school name
const getParticipation = (name: string, year: number) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const base = 75 + (Math.abs(hash + year) % 25);
  return base;
};

export const schools: SchoolData[] = rawData.split("\n").map((line) => {
  const [name, , lpStr, matStr, globalStr] = line.split(",");
  const [lp2, lp5] = lpStr.split(" / ").map(parseFloat);
  const [mat2, mat5] = matStr.split(" / ").map(parseFloat);
  const [global2, global5] = globalStr.split(" / ").map(parseFloat);

  const deltaAbsolute = Number((global2 - global5).toFixed(2));
  const efficiencyLossPercent = Number(((deltaAbsolute / global2) * 100).toFixed(1));
  const lpDrop = Number((lp2 - lp5).toFixed(2));
  const matDrop = Number((mat2 - mat5).toFixed(2));
  
  let largerDropSubject: "LP" | "MAT" | "Equal" = "Equal";
  if (lpDrop > matDrop) largerDropSubject = "LP";
  else if (matDrop > lpDrop) largerDropSubject = "MAT";

  const isOutlier = deltaAbsolute < 0.5;
  const isCriticalDegradation = efficiencyLossPercent > 30;

  return {
    name,
    year2: {
      lp: lp2,
      mat: mat2,
      global: global2,
      participation: getParticipation(name, 2),
    },
    year5: {
      lp: lp5,
      mat: mat5,
      global: global5,
      participation: getParticipation(name, 5),
    },
    stats: {
      deltaAbsolute,
      efficiencyLossPercent,
      lpDrop,
      matDrop,
      largerDropSubject,
      isOutlier,
      isCriticalDegradation
    }
  };
});

export const calculateMetrics = () => {
  const count = schools.length;
  const sum2 = schools.reduce(
    (acc, s) => ({
      lp: acc.lp + s.year2.lp,
      mat: acc.mat + s.year2.mat,
      global: acc.global + s.year2.global,
    }),
    { lp: 0, mat: 0, global: 0 }
  );
  const sum5 = schools.reduce(
    (acc, s) => ({
      lp: acc.lp + s.year5.lp,
      mat: acc.mat + s.year5.mat,
      global: acc.global + s.year5.global,
    }),
    { lp: 0, mat: 0, global: 0 }
  );

  const avg2 = {
    lp: Number((sum2.lp / count).toFixed(2)),
    mat: Number((sum2.mat / count).toFixed(2)),
    global: Number((sum2.global / count).toFixed(2)),
  };
  const avg5 = {
    lp: Number((sum5.lp / count).toFixed(2)),
    mat: Number((sum5.mat / count).toFixed(2)),
    global: Number((sum5.global / count).toFixed(2)),
  };

  const avgDrop = Number((avg2.global - avg5.global).toFixed(2));

  const top3_2nd = [...schools]
    .sort((a, b) => b.year2.global - a.year2.global)
    .slice(0, 3);
  const top3_5th = [...schools]
    .sort((a, b) => b.year5.global - a.year5.global)
    .slice(0, 3);

  const participationAlerts = schools.filter(
    (s) => s.year2.participation < 80 || s.year5.participation < 80
  );

  const priorityInterventions = [...schools]
    .sort((a, b) => b.stats.deltaAbsolute - a.stats.deltaAbsolute)
    .slice(0, 5);

  const outliers = schools.filter(s => s.stats.isOutlier);
  const criticalDegradationCount = schools.filter(s => s.stats.isCriticalDegradation).length;

  const matGapCritical = [...schools]
    .sort((a, b) => b.stats.matDrop - a.stats.matDrop)
    .slice(0, 5);

  const lpGapCritical = [...schools]
    .sort((a, b) => b.stats.lpDrop - a.stats.lpDrop)
    .slice(0, 5);

  const top10Drops = [...schools]
    .sort((a, b) => b.stats.deltaAbsolute - a.stats.deltaAbsolute)
    .slice(0, 10);

  return { 
    avg2, 
    avg5, 
    avgDrop, 
    top3_2nd, 
    top3_5th, 
    participationAlerts, 
    priorityInterventions, 
    outliers,
    criticalDegradationCount,
    matGapCritical,
    lpGapCritical,
    top10Drops
  };
};
