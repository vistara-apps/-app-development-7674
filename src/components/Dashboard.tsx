import React from 'react';
import { InsightCard } from './InsightCard';
import { DataTable } from './DataTable';
import { SimulationRunner } from './SimulationRunner';
import { useApp } from '../contexts/AppContext';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const revenueData = [
  { month: 'Jan', revenue: 4200, target: 4000 },
  { month: 'Feb', revenue: 4800, target: 4200 },
  { month: 'Mar', revenue: 5200, target: 4500 },
  { month: 'Apr', revenue: 6100, target: 4800 },
  { month: 'May', revenue: 6800, target: 5200 },
  { month: 'Jun', revenue: 7400, target: 5500 },
];

const customerData = [
  { segment: 'Enterprise', value: 45, color: '#3B82F6' },
  { segment: 'SMB', value: 35, color: '#10B981' },
  { segment: 'Startup', value: 20, color: '#F59E0B' },
];

const metricsData = [
  { name: 'Total Revenue', value: '$2.4M', change: '+24%', trend: 'up' },
  { name: 'Active Users', value: '15,420', change: '+12%', trend: 'up' },
  { name: 'Conversion Rate', value: '3.2%', change: '-0.8%', trend: 'down' },
  { name: 'Churn Rate', value: '2.1%', change: '-1.2%', trend: 'down' },
];

export const Dashboard: React.FC = () => {
  const { insights, simulations } = useApp();

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricsData.map((metric, index) => (
          <div key={index} className="bg-dark-surface rounded-lg p-6 border border-dark-border">
            <h3 className="text-sm font-medium text-dark-muted">{metric.name}</h3>
            <div className="mt-2 flex items-baseline">
              <p className="text-2xl font-semibold text-white">{metric.value}</p>
              <p className={`ml-2 text-sm font-medium ${
                metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.change}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Insights Grid */}
      <div>
        <h2 className="text-xl font-semibold text-white mb-4">AI-Generated Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {insights.slice(0, 4).map((insight) => (
            <InsightCard key={insight.insightId} insight={insight} />
          ))}
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Revenue vs Target</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="month" stroke="#9CA3AF" />
                <YAxis stroke="#9CA3AF" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }} 
                />
                <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="target" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Customer Segments */}
        <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
          <h3 className="text-lg font-semibold text-white mb-4">Customer Segments</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={customerData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {customerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1F2937', 
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#F9FAFB'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-2">
            {customerData.map((segment, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="text-sm text-dark-text">{segment.segment}</span>
                </div>
                <span className="text-sm font-medium text-white">{segment.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Simulations */}
      {simulations.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Recent Simulations</h2>
          <div className="bg-dark-surface rounded-lg border border-dark-border">
            <DataTable 
              data={simulations.slice(0, 5)} 
              columns={[
                { key: 'name', header: 'Simulation Name' },
                { key: 'status', header: 'Status' },
                { key: 'createdAt', header: 'Created', render: (value) => new Date(value).toLocaleDateString() },
              ]}
            />
          </div>
        </div>
      )}
    </div>
  );
};