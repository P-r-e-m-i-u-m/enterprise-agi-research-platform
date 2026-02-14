export type AgentNodeType = 'PLANNER' | 'RESEARCHER' | 'ANALYST' | 'CRITIC' | 'WRITER' | 'SYSTEM';

export type ResearchStatus = 'idle' | 'queued' | 'running' | 'completed' | 'failed';

export interface AgentStep {
  id: string;
  node: AgentNodeType;
  message: string;
  timestamp: number;
  metadata?: Record<string, unknown>;
}

export interface SubQuestion {
  id: string;
  question: string;
  status: 'pending' | 'researching' | 'analyzed' | 'critiqued' | 'retry' | 'complete';
  confidenceScore: number;
  sources: Source[];
  summary: string;
  criticFeedback: string;
  attempts: number;
}

export interface Source {
  title: string;
  url: string;
  snippet: string;
  relevanceScore: number;
}

export interface ResearchReport {
  title: string;
  abstract: string;
  sections: ReportSection[];
  conclusion: string;
  references: Reference[];
  generatedAt: string;
  overallConfidence: number;
}

export interface ReportSection {
  heading: string;
  content: string;
  subQuestionId: string;
}

export interface Reference {
  id: number;
  authors: string;
  year: string;
  title: string;
  source: string;
  url: string;
}

export interface ResearchTask {
  id: string;
  query: string;
  status: ResearchStatus;
  progress: number;
  subQuestions: SubQuestion[];
  steps: AgentStep[];
  report: ResearchReport | null;
  createdAt: string;
  completedAt: string | null;
  confidenceScores: ConfidenceDataPoint[];
}

export interface ConfidenceDataPoint {
  step: string;
  score: number;
  node: AgentNodeType;
  timestamp: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface GraphState {
  query: string;
  subQuestions: SubQuestion[];
  currentSubQuestionIndex: number;
  iterationCount: number;
  maxIterations: number;
  qualityThreshold: number;
  report: ResearchReport | null;
  steps: AgentStep[];
  confidenceScores: ConfidenceDataPoint[];
  status: ResearchStatus;
}
