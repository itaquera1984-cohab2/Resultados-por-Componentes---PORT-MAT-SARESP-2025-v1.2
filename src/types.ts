export interface SchoolData {
  name: string;
  year2: {
    lp: number;
    mat: number;
    global: number;
    participation: number;
  };
  year5: {
    lp: number;
    mat: number;
    global: number;
    participation: number;
  };
  stats: {
    deltaAbsolute: number;
    efficiencyLossPercent: number;
    lpDrop: number;
    matDrop: number;
    largerDropSubject: "LP" | "MAT" | "Equal";
    isOutlier: boolean;
    isCriticalDegradation: boolean; // > 30% drop
  };
}

export interface NetworkMetrics {
  avg2: { lp: number; mat: number; global: number };
  avg5: { lp: number; mat: number; global: number };
  avgDrop: number;
  top3_2nd: SchoolData[];
  top3_5th: SchoolData[];
  participationAlerts: SchoolData[];
  priorityInterventions: SchoolData[];
  outliers: SchoolData[];
  criticalDegradationCount: number;
  matGapCritical: SchoolData[];
  lpGapCritical: SchoolData[];
  top10Drops: SchoolData[];
}
