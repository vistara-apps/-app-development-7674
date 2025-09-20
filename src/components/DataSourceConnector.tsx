import React, { useState } from 'react';
import { Database, Upload, Link, Check, AlertCircle } from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import clsx from 'clsx';

interface DataSourceConnectorProps {
  variant?: 'select' | 'configure' | 'default';
}

const sourceTypes = [
  {
    id: 'database',
    name: 'Database',
    icon: Database,
    description: 'Connect to PostgreSQL, MySQL, or other databases',
    fields: [
      { name: 'host', label: 'Host', type: 'text', placeholder: 'localhost' },
      { name: 'port', label: 'Port', type: 'number', placeholder: '5432' },
      { name: 'database', label: 'Database', type: 'text', placeholder: 'mydb' },
      { name: 'username', label: 'Username', type: 'text', placeholder: 'user' },
      { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
    ]
  },
  {
    id: 'csv',
    name: 'CSV Upload',
    icon: Upload,
    description: 'Upload CSV files for analysis',
    fields: []
  },
  {
    id: 'api',
    name: 'API Endpoint',
    icon: Link,
    description: 'Connect to REST APIs and webhooks',
    fields: [
      { name: 'url', label: 'API URL', type: 'url', placeholder: 'https://api.example.com/data' },
      { name: 'apiKey', label: 'API Key', type: 'password', placeholder: 'your-api-key' },
      { name: 'method', label: 'HTTP Method', type: 'select', options: ['GET', 'POST'] },
    ]
  },
  {
    id: 'spreadsheet',
    name: 'Spreadsheet',
    icon: Database,
    description: 'Google Sheets, Excel Online, or Airtable',
    fields: [
      { name: 'sheetId', label: 'Sheet ID', type: 'text', placeholder: 'Sheet identifier' },
      { name: 'range', label: 'Range', type: 'text', placeholder: 'A1:Z1000' },
    ]
  }
];

export const DataSourceConnector: React.FC<DataSourceConnectorProps> = ({ variant = 'default' }) => {
  const { addDataSource, dataSources } = useApp();
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [connectionData, setConnectionData] = useState<Record<string, any>>({});
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const selectedSource = sourceTypes.find(s => s.id === selectedType);

  const handleConnect = async () => {
    if (!selectedSource) return;

    setIsConnecting(true);
    setConnectionStatus('idle');

    // Simulate connection process
    setTimeout(() => {
      try {
        addDataSource({
          userId: 'user-1',
          type: selectedType as any,
          name: connectionData.name || `${selectedSource.name} Connection`,
          connectionDetails: connectionData,
          status: 'connected'
        });
        setConnectionStatus('success');
        setConnectionData({});
        setSelectedType(null);
      } catch (error) {
        setConnectionStatus('error');
      } finally {
        setIsConnecting(false);
      }
    }, 2000);
  };

  const handleFieldChange = (fieldName: string, value: string) => {
    setConnectionData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      {connectionStatus !== 'idle' && (
        <div className={clsx(
          'flex items-center space-x-2 p-4 rounded-lg',
          connectionStatus === 'success' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
        )}>
          {connectionStatus === 'success' ? (
            <Check className="w-5 h-5" />
          ) : (
            <AlertCircle className="w-5 h-5" />
          )}
          <span>
            {connectionStatus === 'success' 
              ? 'Data source connected successfully!' 
              : 'Failed to connect. Please check your credentials.'
            }
          </span>
        </div>
      )}

      {/* Existing Data Sources */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Connected Data Sources</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dataSources.map((source) => (
            <div key={source.sourceId} className="bg-dark-surface rounded-lg p-4 border border-dark-border">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-white">{source.name}</h4>
                  <p className="text-sm text-dark-muted capitalize">{source.type}</p>
                </div>
                <div className={clsx(
                  'w-3 h-3 rounded-full',
                  source.status === 'connected' ? 'bg-green-400' :
                  source.status === 'error' ? 'bg-red-400' : 'bg-yellow-400'
                )} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add New Data Source */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Add New Data Source</h3>
        
        {!selectedType ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sourceTypes.map((sourceType) => (
              <button
                key={sourceType.id}
                onClick={() => setSelectedType(sourceType.id)}
                className="p-6 bg-dark-surface border border-dark-border rounded-lg text-left hover:border-primary transition-smooth"
              >
                <div className="flex items-start space-x-3">
                  <sourceType.icon className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h4 className="font-medium text-white">{sourceType.name}</h4>
                    <p className="text-sm text-dark-muted mt-1">{sourceType.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-dark-surface rounded-lg p-6 border border-dark-border">
            <div className="flex items-center justify-between mb-6">
              <h4 className="text-lg font-medium text-white">Configure {selectedSource?.name}</h4>
              <button
                onClick={() => setSelectedType(null)}
                className="text-dark-muted hover:text-white"
              >
                ← Back
              </button>
            </div>

            {selectedSource?.id === 'csv' ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">
                    Connection Name
                  </label>
                  <input
                    type="text"
                    value={connectionData.name || ''}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="My CSV Data"
                  />
                </div>
                <div className="border-2 border-dashed border-dark-border rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 text-dark-muted mx-auto mb-2" />
                  <p className="text-dark-muted">Drop your CSV file here or click to browse</p>
                  <input type="file" accept=".csv" className="hidden" />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-2">
                    Connection Name
                  </label>
                  <input
                    type="text"
                    value={connectionData.name || ''}
                    onChange={(e) => handleFieldChange('name', e.target.value)}
                    className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder={`${selectedSource?.name} Connection`}
                  />
                </div>
                
                {selectedSource?.fields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-dark-muted mb-2">
                      {field.label}
                    </label>
                    {field.type === 'select' ? (
                      <select
                        value={connectionData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select...</option>
                        {field.options?.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        value={connectionData[field.name] || ''}
                        onChange={(e) => handleFieldChange(field.name, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6 flex space-x-4">
              <button
                onClick={handleConnect}
                disabled={isConnecting}
                className={clsx(
                  'px-4 py-2 rounded-md font-medium transition-smooth',
                  isConnecting 
                    ? 'bg-yellow-600 text-white cursor-not-allowed'
                    : 'bg-primary hover:bg-blue-600 text-white'
                )}
              >
                {isConnecting ? 'Connecting...' : 'Connect'}
              </button>
              <button
                onClick={() => setSelectedType(null)}
                className="px-4 py-2 border border-dark-border rounded-md text-dark-text hover:text-white hover:border-white transition-smooth"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};