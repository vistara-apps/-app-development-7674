import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { AppShell } from './components/AppShell';
import { Dashboard } from './components/Dashboard';
import { DataSourceConnector } from './components/DataSourceConnector';
import { InsightCard } from './components/InsightCard';
import { SimulationRunner } from './components/SimulationRunner';
import { RiskAssessmentForm } from './components/RiskAssessmentForm';
import { DataTable } from './components/DataTable';
import { useApp } from './contexts/AppContext';

const AppContent: React.FC = () => {
  const { activeView, insights, dataSources, simulations } = useApp();

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      
      case 'data-sources':
        return <DataSourceConnector variant="configure" />;
      
      case 'insights':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">AI-Generated Insights</h2>
              <button className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-md font-medium transition-smooth">
                Generate New Insights
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {insights.map((insight) => (
                <InsightCard key={insight.insightId} insight={insight} />
              ))}
            </div>

            <div className="bg-dark-surface rounded-lg border border-dark-border">
              <div className="p-6 border-b border-dark-border">
                <h3 className="text-lg font-semibold text-white">Insights History</h3>
              </div>
              <DataTable 
                data={insights}
                variant="sortable"
                columns={[
                  { key: 'title', header: 'Insight' },
                  { key: 'type', header: 'Type' },
                  { key: 'category', header: 'Category' },
                  { 
                    key: 'confidenceScore', 
                    header: 'Confidence', 
                    render: (value) => `${Math.round(value * 100)}%` 
                  },
                  { 
                    key: 'createdAt', 
                    header: 'Created', 
                    render: (value) => new Date(value).toLocaleDateString() 
                  },
                ]}
              />
            </div>
          </div>
        );
      
      case 'simulations':
        return (
          <div className="space-y-6">
            <SimulationRunner variant="realTime" />
            
            {simulations.length > 0 && (
              <div className="bg-dark-surface rounded-lg border border-dark-border">
                <div className="p-6 border-b border-dark-border">
                  <h3 className="text-lg font-semibold text-white">Simulation History</h3>
                </div>
                <DataTable 
                  data={simulations}
                  variant="filterable"
                  columns={[
                    { key: 'name', header: 'Simulation Name' },
                    { 
                      key: 'status', 
                      header: 'Status',
                      render: (value) => (
                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                          value === 'completed' ? 'bg-green-900 text-green-200' :
                          value === 'running' ? 'bg-yellow-900 text-yellow-200' :
                          value === 'failed' ? 'bg-red-900 text-red-200' :
                          'bg-gray-900 text-gray-200'
                        }`}>
                          {value}
                        </span>
                      )
                    },
                    { 
                      key: 'createdAt', 
                      header: 'Created', 
                      render: (value) => new Date(value).toLocaleDateString() 
                    },
                  ]}
                />
              </div>
            )}
          </div>
        );
      
      case 'analytics':
        return (
          <div className="space-y-6">
            <RiskAssessmentForm variant="structured" />
          </div>
        );
      
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppShell>
      {renderContent()}
    </AppShell>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;