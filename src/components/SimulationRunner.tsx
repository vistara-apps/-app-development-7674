import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import clsx from 'clsx';

interface SimulationRunnerProps {
  variant?: 'stepByStep' | 'realTime' | 'default';
}

export const SimulationRunner: React.FC<SimulationRunnerProps> = ({ variant = 'default' }) => {
  const { runSimulation, simulations } = useApp();
  const [isRunning, setIsRunning] = useState(false);
  const [parameters, setParameters] = useState({
    scenario: 'growth',
    marketCondition: 'optimistic',
    timeframe: '12months',
    budget: 100000,
    targetMetric: 'revenue'
  });

  const handleRunSimulation = async () => {
    setIsRunning(true);
    
    await runSimulation({
      userId: 'user-1',
      name: `${parameters.scenario} Scenario - ${new Date().toLocaleString()}`,
      parameters,
      results: {}
    });

    setTimeout(() => {
      setIsRunning(false);
    }, 3000);
  };

  const latestSimulation = simulations[simulations.length - 1];

  return (
    <div className="space-y-6">
      {/* Simulation Controls */}
      <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
        <h3 className="text-lg font-semibold text-white mb-4">Simulation Parameters</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-dark-muted mb-2">
              Scenario Type
            </label>
            <select
              value={parameters.scenario}
              onChange={(e) => setParameters(prev => ({ ...prev, scenario: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="growth">Growth Strategy</option>
              <option value="expansion">Market Expansion</option>
              <option value="optimization">Cost Optimization</option>
              <option value="innovation">Product Innovation</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-muted mb-2">
              Market Condition
            </label>
            <select
              value={parameters.marketCondition}
              onChange={(e) => setParameters(prev => ({ ...prev, marketCondition: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="optimistic">Optimistic</option>
              <option value="realistic">Realistic</option>
              <option value="pessimistic">Pessimistic</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-muted mb-2">
              Timeframe
            </label>
            <select
              value={parameters.timeframe}
              onChange={(e) => setParameters(prev => ({ ...prev, timeframe: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="3months">3 Months</option>
              <option value="6months">6 Months</option>
              <option value="12months">12 Months</option>
              <option value="24months">24 Months</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-muted mb-2">
              Budget ($)
            </label>
            <input
              type="number"
              value={parameters.budget}
              onChange={(e) => setParameters(prev => ({ ...prev, budget: parseInt(e.target.value) }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-dark-muted mb-2">
              Target Metric
            </label>
            <select
              value={parameters.targetMetric}
              onChange={(e) => setParameters(prev => ({ ...prev, targetMetric: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="revenue">Revenue</option>
              <option value="users">User Growth</option>
              <option value="retention">Customer Retention</option>
              <option value="conversion">Conversion Rate</option>
            </select>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <button
            onClick={handleRunSimulation}
            disabled={isRunning}
            className={clsx(
              'flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-smooth',
              isRunning 
                ? 'bg-yellow-600 text-white cursor-not-allowed'
                : 'bg-primary hover:bg-blue-600 text-white'
            )}
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Running...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Run Simulation</span>
              </>
            )}
          </button>

          <button className="flex items-center space-x-2 px-4 py-2 border border-dark-border rounded-md text-dark-text hover:text-white hover:border-white transition-smooth">
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>

          <button className="flex items-center space-x-2 px-4 py-2 border border-dark-border rounded-md text-dark-text hover:text-white hover:border-white transition-smooth">
            <Settings className="w-4 h-4" />
            <span>Advanced</span>
          </button>
        </div>
      </div>

      {/* Simulation Results */}
      {latestSimulation && (
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Latest Simulation Results</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-green-400">84%</div>
              <div className="text-sm text-dark-muted">Success Probability</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-blue-400">$1.2M</div>
              <div className="text-sm text-dark-muted">Projected Revenue</div>
            </div>
            <div className="text-center p-4 bg-dark-bg rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">6.2x</div>
              <div className="text-sm text-dark-muted">ROI Multiplier</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-dark-muted">Status:</span>
              <span className={clsx(
                'font-medium',
                latestSimulation.status === 'completed' ? 'text-green-400' :
                latestSimulation.status === 'running' ? 'text-yellow-400' : 'text-red-400'
              )}>
                {latestSimulation.status}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-dark-muted">Created:</span>
              <span className="text-white">{latestSimulation.createdAt.toLocaleString()}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};