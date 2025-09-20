import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  Lightbulb, 
  Settings, 
  Play, 
  BarChart3,
  User
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import clsx from 'clsx';

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'data-sources', name: 'Data Sources', icon: Database },
  { id: 'insights', name: 'Insights', icon: Lightbulb },
  { id: 'simulations', name: 'Simulations', icon: Play },
  { id: 'analytics', name: 'Analytics', icon: BarChart3 },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activeView, setActiveView, user } = useApp();

  return (
    <div className="min-h-screen bg-dark-bg flex">
      {/* Sidebar */}
      <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-dark-border">
          <h1 className="text-xl font-bold text-white">DecisionPulse</h1>
          <p className="text-sm text-dark-muted">AI-Powered Decisions</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigation.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={clsx(
                'w-full flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-smooth',
                activeView === item.id
                  ? 'bg-primary text-white'
                  : 'text-dark-text hover:bg-dark-border hover:text-white'
              )}
            >
              <item.icon className="w-5 h-5 mr-3" />
              {item.name}
            </button>
          ))}
        </nav>

        {/* User Profile */}
        <div className="p-4 border-t border-dark-border">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.email}</p>
              <p className="text-xs text-dark-muted capitalize">{user?.subscriptionPlan} Plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-dark-surface border-b border-dark-border px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white capitalize">
              {activeView.replace('-', ' ')}
            </h2>
            <div className="flex items-center space-x-4">
              <button className="p-2 text-dark-muted hover:text-white transition-smooth">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};