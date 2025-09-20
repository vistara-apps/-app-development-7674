import React from 'react';
import { TrendingUp, TrendingDown, Minus, AlertTriangle, Target, Zap, Users } from 'lucide-react';
import { Insight } from '../types';
import clsx from 'clsx';

interface InsightCardProps {
  insight: Insight;
  variant?: 'default' | 'highlighted';
}

const getInsightIcon = (type: string) => {
  switch (type) {
    case 'trend': return TrendingUp;
    case 'anomaly': return AlertTriangle;
    case 'prediction': return Target;
    case 'correlation': return Zap;
    default: return TrendingUp;
  }
};

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return TrendingUp;
    case 'down': return TrendingDown;
    case 'stable': return Minus;
    default: return Minus;
  }
};

const getCardColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'revenue': return 'from-orange-500 to-red-500';
    case 'market': return 'from-blue-500 to-cyan-500';
    case 'retention': return 'from-purple-500 to-pink-500';
    case 'features': return 'from-green-500 to-emerald-500';
    default: return 'from-gray-500 to-gray-600';
  }
};

export const InsightCard: React.FC<InsightCardProps> = ({ insight, variant = 'default' }) => {
  const IconComponent = getInsightIcon(insight.type);
  const TrendIconComponent = getTrendIcon(insight.trend || 'stable');
  const cardColor = getCardColor(insight.category);

  return (
    <div className={clsx(
      'relative overflow-hidden rounded-lg p-6 transition-smooth hover:scale-105',
      variant === 'highlighted' ? 'ring-2 ring-primary' : '',
      'bg-gradient-to-br',
      cardColor
    )}>
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-2">
            <IconComponent className="w-5 h-5 text-white" />
            <span className="text-xs font-medium text-white opacity-90 uppercase tracking-wide">
              {insight.type}
            </span>
          </div>
          <div className="flex items-center space-x-1">
            {insight.value && (
              <>
                <TrendIconComponent className={clsx(
                  'w-4 h-4',
                  insight.trend === 'up' ? 'text-green-200' : 
                  insight.trend === 'down' ? 'text-red-200' : 'text-gray-200'
                )} />
                <span className="text-sm font-bold text-white">
                  {insight.value > 0 ? '+' : ''}{insight.value}%
                </span>
              </>
            )}
          </div>
        </div>

        <div className="mt-4">
          <h3 className="text-lg font-semibold text-white leading-tight">
            {insight.title}
          </h3>
          <p className="mt-2 text-sm text-white opacity-90 leading-relaxed">
            {insight.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-xs text-white opacity-75">
            {insight.category}
          </span>
          <div className="flex items-center space-x-1">
            <span className="text-xs text-white opacity-75">Confidence:</span>
            <span className="text-xs font-medium text-white">
              {Math.round(insight.confidenceScore * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};