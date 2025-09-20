export interface User {
  userId: string;
  email: string;
  subscriptionPlan: 'free' | 'pro' | 'enterprise';
  createdAt: Date;
}

export interface DataSource {
  sourceId: string;
  userId: string;
  type: 'database' | 'csv' | 'api' | 'spreadsheet';
  connectionDetails: Record<string, any>;
  status: 'connected' | 'disconnected' | 'error';
  name: string;
}

export interface Dataset {
  datasetId: string;
  sourceId: string;
  name: string;
  schema: Record<string, string>;
  lastIngestedAt: Date;
  recordCount: number;
}

export interface Insight {
  insightId: string;
  datasetId: string;
  type: 'trend' | 'anomaly' | 'correlation' | 'prediction';
  title: string;
  description: string;
  confidenceScore: number;
  createdAt: Date;
  value?: number;
  trend?: 'up' | 'down' | 'stable';
  category: string;
}

export interface Simulation {
  simulationId: string;
  userId: string;
  name: string;
  parameters: Record<string, any>;
  results: Record<string, any>;
  createdAt: Date;
  status: 'pending' | 'running' | 'completed' | 'failed';
}

export interface DecisionFramework {
  frameworkId: string;
  userId: string;
  name: string;
  steps: string[];
  riskFactors: string[];
}