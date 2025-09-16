export interface User {
  id: string;
  name: string;
  role: 'Jurado' | 'Administrador';
}

export interface Participant {
  id: number;
  name:string;
  department: string;
  videoUrl: string;
}

export interface Score {
  level: 'min' | 'med' | 'max' | null;
  points: 1 | 3 | 5 | 0;
}

export type EvaluationScores = Record<string, Score>;

export interface Evaluation {
  participantId: number;
  judgeId: string;
  scores: EvaluationScores;
  totalScore: number;
  lastUpdated: string;
}

export interface RubricCriterion {
  id: string;
  title: string;
  levels: {
    min: { points: 1; description: string };
    med: { points: 3; description: string };
    max: { points: 5; description: string };
  };
}

export interface ParticipantStatus extends Participant {
  evaluation: Evaluation | null;
}

export interface Metric {
    participantId: number;
    name: string;
    averageScore: number;
    evaluationCount: number;
}

export interface JudgeEvaluationStatus {
  judgeName: string;
  hasEvaluated: boolean;
}

export interface AdminParticipantStatus extends Participant {
  evaluationStatus: JudgeEvaluationStatus[];
}