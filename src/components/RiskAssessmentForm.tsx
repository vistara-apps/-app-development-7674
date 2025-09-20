import React, { useState } from 'react';
import { AlertTriangle, Shield, TrendingUp, Users, DollarSign, Clock } from 'lucide-react';
import clsx from 'clsx';

interface RiskFactor {
  id: string;
  category: string;
  name: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  likelihood: 'low' | 'medium' | 'high';
  mitigation?: string;
}

interface RiskAssessmentFormProps {
  variant?: 'structured' | 'freeform' | 'default';
}

const riskCategories = [
  { id: 'financial', name: 'Financial', icon: DollarSign, color: 'text-green-400' },
  { id: 'market', name: 'Market', icon: TrendingUp, color: 'text-blue-400' },
  { id: 'operational', name: 'Operational', icon: Shield, color: 'text-purple-400' },
  { id: 'technical', name: 'Technical', icon: AlertTriangle, color: 'text-yellow-400' },
  { id: 'regulatory', name: 'Regulatory', icon: Shield, color: 'text-red-400' },
  { id: 'competitive', name: 'Competitive', icon: Users, color: 'text-cyan-400' },
];

const defaultRisks: RiskFactor[] = [
  {
    id: '1',
    category: 'financial',
    name: 'Budget Overrun',
    description: 'Project costs exceeding allocated budget by more than 20%',
    impact: 'high',
    likelihood: 'medium',
    mitigation: 'Implement strict budget monitoring and approval processes'
  },
  {
    id: '2',
    category: 'market',
    name: 'Market Saturation',
    description: 'Target market becomes saturated before product launch',
    impact: 'high',
    likelihood: 'low',
    mitigation: 'Diversify target segments and geographic markets'
  },
  {
    id: '3',
    category: 'technical',
    name: 'Integration Complexity',
    description: 'Technical integration proves more complex than estimated',
    impact: 'medium',
    likelihood: 'high',
    mitigation: 'Conduct thorough technical assessment and build buffer time'
  }
];

export const RiskAssessmentForm: React.FC<RiskAssessmentFormProps> = ({ variant = 'default' }) => {
  const [risks, setRisks] = useState<RiskFactor[]>(defaultRisks);
  const [newRisk, setNewRisk] = useState<Partial<RiskFactor>>({
    category: 'financial',
    impact: 'medium',
    likelihood: 'medium'
  });
  const [showAddForm, setShowAddForm] = useState(false);

  const getRiskScore = (impact: string, likelihood: string) => {
    const impactScore = impact === 'low' ? 1 : impact === 'medium' ? 2 : 3;
    const likelihoodScore = likelihood === 'low' ? 1 : likelihood === 'medium' ? 2 : 3;
    return impactScore * likelihoodScore;
  };

  const getRiskLevel = (score: number) => {
    if (score <= 2) return { level: 'Low', color: 'text-green-400 bg-green-900' };
    if (score <= 6) return { level: 'Medium', color: 'text-yellow-400 bg-yellow-900' };
    return { level: 'High', color: 'text-red-400 bg-red-900' };
  };

  const handleAddRisk = () => {
    if (newRisk.name && newRisk.description) {
      setRisks(prev => [...prev, {
        ...newRisk,
        id: Date.now().toString()
      } as RiskFactor]);
      setNewRisk({
        category: 'financial',
        impact: 'medium',
        likelihood: 'medium'
      });
      setShowAddForm(false);
    }
  };

  const overallRiskScore = risks.reduce((acc, risk) => {
    return acc + getRiskScore(risk.impact, risk.likelihood);
  }, 0) / risks.length;

  const overallRisk = getRiskLevel(overallRiskScore);

  return (
    <div className="space-y-6">
      {/* Risk Overview */}
      <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white">Risk Assessment Overview</h3>
          <div className={clsx(
            'px-3 py-1 rounded-full text-sm font-medium',
            overallRisk.color
          )}>
            {overallRisk.level} Risk
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-4 bg-dark-bg rounded-lg">
            <div className="text-2xl font-bold text-white">{risks.length}</div>
            <div className="text-sm text-dark-muted">Total Risks</div>
          </div>
          <div className="text-center p-4 bg-dark-bg rounded-lg">
            <div className="text-2xl font-bold text-red-400">
              {risks.filter(r => getRiskScore(r.impact, r.likelihood) >= 6).length}
            </div>
            <div className="text-sm text-dark-muted">High Risk Items</div>
          </div>
          <div className="text-center p-4 bg-dark-bg rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">
              {risks.filter(r => r.mitigation).length}
            </div>
            <div className="text-sm text-dark-muted">Mitigated Risks</div>
          </div>
        </div>
      </div>

      {/* Risk Categories */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {riskCategories.map((category) => {
          const categoryRisks = risks.filter(r => r.category === category.id);
          return (
            <div key={category.id} className="bg-dark-surface rounded-lg p-4 border border-dark-border text-center">
              <category.icon className={clsx('w-6 h-6 mx-auto mb-2', category.color)} />
              <div className="text-sm font-medium text-white">{category.name}</div>
              <div className="text-xs text-dark-muted">{categoryRisks.length} risks</div>
            </div>
          );
        })}
      </div>

      {/* Risk List */}
      <div className="bg-dark-surface rounded-lg border border-dark-border">
        <div className="p-6 border-b border-dark-border">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">Risk Factors</h3>
            <button
              onClick={() => setShowAddForm(true)}
              className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-md font-medium transition-smooth"
            >
              Add Risk
            </button>
          </div>
        </div>

        <div className="divide-y divide-dark-border">
          {risks.map((risk) => {
            const score = getRiskScore(risk.impact, risk.likelihood);
            const riskLevel = getRiskLevel(score);
            const category = riskCategories.find(c => c.id === risk.category);

            return (
              <div key={risk.id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      {category && <category.icon className={clsx('w-4 h-4', category.color)} />}
                      <h4 className="font-medium text-white">{risk.name}</h4>
                      <div className={clsx(
                        'px-2 py-1 rounded text-xs font-medium',
                        riskLevel.color
                      )}>
                        {riskLevel.level}
                      </div>
                    </div>
                    <p className="text-sm text-dark-muted mb-3">{risk.description}</p>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      <span className="text-dark-muted">
                        Impact: <span className="text-white capitalize">{risk.impact}</span>
                      </span>
                      <span className="text-dark-muted">
                        Likelihood: <span className="text-white capitalize">{risk.likelihood}</span>
                      </span>
                      <span className="text-dark-muted">
                        Score: <span className="text-white">{score}/9</span>
                      </span>
                    </div>

                    {risk.mitigation && (
                      <div className="mt-3 p-3 bg-dark-bg rounded-md">
                        <div className="flex items-center space-x-2 mb-1">
                          <Shield className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium text-green-400">Mitigation</span>
                        </div>
                        <p className="text-sm text-dark-text">{risk.mitigation}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Risk Form */}
      {showAddForm && (
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Add New Risk Factor</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-dark-muted mb-2">Risk Name</label>
              <input
                type="text"
                value={newRisk.name || ''}
                onChange={(e) => setNewRisk(prev => ({ ...prev, name: e.target.value }))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Enter risk name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-muted mb-2">Category</label>
              <select
                value={newRisk.category || 'financial'}
                onChange={(e) => setNewRisk(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {riskCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-muted mb-2">Impact</label>
              <select
                value={newRisk.impact || 'medium'}
                onChange={(e) => setNewRisk(prev => ({ ...prev, impact: e.target.value as any }))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-muted mb-2">Likelihood</label>
              <select
                value={newRisk.likelihood || 'medium'}
                onChange={(e) => setNewRisk(prev => ({ ...prev, likelihood: e.target.value as any }))}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-dark-muted mb-2">Description</label>
            <textarea
              value={newRisk.description || ''}
              onChange={(e) => setNewRisk(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
              rows={3}
              placeholder="Describe the risk factor and its potential impact"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-dark-muted mb-2">Mitigation Strategy (Optional)</label>
            <textarea
              value={newRisk.mitigation || ''}
              onChange={(e) => setNewRisk(prev => ({ ...prev, mitigation: e.target.value }))}
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
              rows={2}
              placeholder="How can this risk be mitigated or managed?"
            />
          </div>

          <div className="flex space-x-4">
            <button
              onClick={handleAddRisk}
              className="px-4 py-2 bg-primary hover:bg-blue-600 text-white rounded-md font-medium transition-smooth"
            >
              Add Risk
            </button>
            <button
              onClick={() => setShowAddForm(false)}
              className="px-4 py-2 border border-dark-border rounded-md text-dark-text hover:text-white hover:border-white transition-smooth"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};