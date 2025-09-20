import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, DataSource, Dataset, Insight, Simulation } from '../types';

interface AppContextType {
  user: User | null;
  dataSources: DataSource[];
  datasets: Dataset[];
  insights: Insight[];
  simulations: Simulation[];
  activeView: string;
  setActiveView: (view: string) => void;
  addDataSource: (source: Omit<DataSource, 'sourceId'>) => void;
  addInsight: (insight: Omit<Insight, 'insightId'>) => void;
  runSimulation: (simulation: Omit<Simulation, 'simulationId' | 'createdAt' | 'status'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user] = useState<User>({
    userId: 'user-1',
    email: 'demo@decisionpulse.com',
    subscriptionPlan: 'pro',
    createdAt: new Date()
  });

  const [dataSources, setDataSources] = useState<DataSource[]>([
    {
      sourceId: 'ds-1',
      userId: 'user-1',
      type: 'database',
      name: 'Customer Database',
      connectionDetails: { host: 'prod-db.company.com' },
      status: 'connected'
    },
    {
      sourceId: 'ds-2',
      userId: 'user-1',
      type: 'spreadsheet',
      name: 'Sales Data',
      connectionDetails: { sheetId: 'abc123' },
      status: 'connected'
    }
  ]);

  const [datasets] = useState<Dataset[]>([
    {
      datasetId: 'dt-1',
      sourceId: 'ds-1',
      name: 'Customer Metrics',
      schema: { id: 'string', revenue: 'number', date: 'date' },
      lastIngestedAt: new Date(),
      recordCount: 15420
    }
  ]);

  const [insights, setInsights] = useState<Insight[]>([
    {
      insightId: 'i-1',
      datasetId: 'dt-1',
      type: 'trend',
      title: 'Revenue Growth',
      description: 'Revenue has increased by 24% over the past quarter',
      confidenceScore: 0.92,
      createdAt: new Date(),
      value: 24,
      trend: 'up',
      category: 'Revenue'
    },
    {
      insightId: 'i-2',
      datasetId: 'dt-1',
      type: 'prediction',
      title: 'Market Forecast',
      description: 'Projected 18% market expansion in Q2',
      confidenceScore: 0.87,
      createdAt: new Date(),
      value: 18,
      trend: 'up',
      category: 'Market'
    },
    {
      insightId: 'i-3',
      datasetId: 'dt-1',
      type: 'anomaly',
      title: 'User Retention',
      description: 'Customer churn decreased by 12% this month',
      confidenceScore: 0.85,
      createdAt: new Date(),
      value: -12,
      trend: 'down',
      category: 'Retention'
    },
    {
      insightId: 'i-4',
      datasetId: 'dt-1',
      type: 'correlation',
      title: 'Feature Usage',
      description: 'Strong correlation between feature adoption and revenue',
      confidenceScore: 0.91,
      createdAt: new Date(),
      value: 91,
      trend: 'stable',
      category: 'Features'
    }
  ]);

  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [activeView, setActiveView] = useState('dashboard');

  const addDataSource = (source: Omit<DataSource, 'sourceId'>) => {
    const newSource = {
      ...source,
      sourceId: `ds-${Date.now()}`
    };
    setDataSources(prev => [...prev, newSource]);
  };

  const addInsight = (insight: Omit<Insight, 'insightId'>) => {
    const newInsight = {
      ...insight,
      insightId: `i-${Date.now()}`
    };
    setInsights(prev => [...prev, newInsight]);
  };

  const runSimulation = (simulation: Omit<Simulation, 'simulationId' | 'createdAt' | 'status'>) => {
    const newSimulation = {
      ...simulation,
      simulationId: `sim-${Date.now()}`,
      createdAt: new Date(),
      status: 'running' as const
    };
    setSimulations(prev => [...prev, newSimulation]);
    
    // Simulate completion after 3 seconds
    setTimeout(() => {
      setSimulations(prev => prev.map(sim => 
        sim.simulationId === newSimulation.simulationId 
          ? { ...sim, status: 'completed' as const, results: { outcome: 'positive', confidence: 0.84 } }
          : sim
      ));
    }, 3000);
  };

  return (
    <AppContext.Provider value={{
      user,
      dataSources,
      datasets,
      insights,
      simulations,
      activeView,
      setActiveView,
      addDataSource,
      addInsight,
      runSimulation
    }}>
      {children}
    </AppContext.Provider>
  );
};