import React from 'react';
import { cn } from '@/lib/utils';

interface TimelineItem {
  id: string;
  title: string;
  description?: string;
  date?: string;
  icon?: React.ReactNode;
  status?: 'completed' | 'current' | 'upcoming';
}

interface TimelineProps {
  items: TimelineItem[];
  className?: string;
  showConnectors?: boolean;
}

const statusClasses = {
  completed: 'bg-green-500',
  current: 'bg-blue-500',
  upcoming: 'bg-gray-300',
};

export function Timeline({ 
  items, 
  className,
  showConnectors = true 
}: TimelineProps) {
  return (
    <div className={cn('relative', className)}>
      {items.map((item, index) => (
        <div key={item.id} className="flex items-start mb-6">
          {/* Icon */}
          <div className="flex-shrink-0 mr-4">
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center text-white',
                item.status ? statusClasses[item.status] : 'bg-gray-400'
              )}
            >
              {item.icon || (
                <div className="w-2 h-2 rounded-full bg-white" />
              )}
            </div>
            
            {/* Connector */}
            {showConnectors && index < items.length - 1 && (
              <div className="w-0.5 h-6 bg-gray-300 mx-auto mt-2" />
            )}
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-sm font-medium text-gray-900">
                {item.title}
              </h3>
              {item.date && (
                <span className="text-xs text-gray-500">
                  {item.date}
                </span>
              )}
            </div>
            
            {item.description && (
              <p className="text-sm text-gray-600">
                {item.description}
              </p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
} 