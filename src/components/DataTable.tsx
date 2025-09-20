import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Search } from 'lucide-react';
import clsx from 'clsx';

interface Column {
  key: string;
  header: string;
  render?: (value: any, row: any) => React.ReactNode;
  sortable?: boolean;
}

interface DataTableProps {
  data: any[];
  columns: Column[];
  variant?: 'sortable' | 'filterable' | 'pagination' | 'default';
}

export const DataTable: React.FC<DataTableProps> = ({ 
  data, 
  columns, 
  variant = 'default' 
}) => {
  const [sortColumn, setSortColumn] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [filter, setFilter] = useState('');

  const handleSort = (columnKey: string) => {
    if (sortColumn === columnKey) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortColumn(columnKey);
      setSortDirection('asc');
    }
  };

  const filteredData = variant === 'filterable' || variant === 'sortable' 
    ? data.filter(row => 
        Object.values(row).some(value => 
          String(value).toLowerCase().includes(filter.toLowerCase())
        )
      )
    : data;

  const sortedData = sortColumn 
    ? [...filteredData].sort((a, b) => {
        const aVal = a[sortColumn];
        const bVal = b[sortColumn];
        
        if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
        return 0;
      })
    : filteredData;

  return (
    <div className="w-full">
      {(variant === 'filterable' || variant === 'sortable') && (
        <div className="mb-4 flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-dark-muted" />
            <input
              type="text"
              placeholder="Search..."
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-10 pr-4 py-2 bg-dark-surface border border-dark-border rounded-md text-white placeholder-dark-muted focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-border">
              {columns.map((column) => (
                <th 
                  key={column.key}
                  className={clsx(
                    'px-4 py-3 text-left text-sm font-medium text-dark-muted',
                    (variant === 'sortable' || column.sortable) && 'cursor-pointer hover:text-white'
                  )}
                  onClick={() => (variant === 'sortable' || column.sortable) && handleSort(column.key)}
                >
                  <div className="flex items-center space-x-1">
                    <span>{column.header}</span>
                    {(variant === 'sortable' || column.sortable) && (
                      <div className="flex flex-col">
                        <ChevronUp 
                          className={clsx(
                            'w-3 h-3',
                            sortColumn === column.key && sortDirection === 'asc' 
                              ? 'text-primary' : 'text-gray-400'
                          )} 
                        />
                        <ChevronDown 
                          className={clsx(
                            'w-3 h-3 -mt-1',
                            sortColumn === column.key && sortDirection === 'desc' 
                              ? 'text-primary' : 'text-gray-400'
                          )} 
                        />
                      </div>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row, index) => (
              <tr 
                key={index}
                className="border-b border-dark-border hover:bg-dark-border transition-smooth"
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-4 py-3 text-sm text-white">
                    {column.render 
                      ? column.render(row[column.key], row)
                      : String(row[column.key])
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {sortedData.length === 0 && (
        <div className="text-center py-8 text-dark-muted">
          No data available
        </div>
      )}
    </div>
  );
};