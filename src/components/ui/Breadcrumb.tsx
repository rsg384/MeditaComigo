import React from 'react';
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  showHome?: boolean;
}

export function Breadcrumb({ 
  items, 
  className,
  showHome = true 
}: BreadcrumbProps) {
  const allItems = showHome 
    ? [{ label: 'Início', href: '/' }, ...items]
    : items;

  return (
    <nav className={cn('flex items-center space-x-1 text-sm', className)}>
      {allItems.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <ChevronRight className="w-4 h-4 text-gray-400" />
          )}
          
          {item.href ? (
            <Link
              href={item.href}
              className={cn(
                'text-gray-500 hover:text-gray-700 transition-colors',
                index === allItems.length - 1 && 'text-gray-900 font-medium'
              )}
            >
              {index === 0 && showHome ? (
                <Home className="w-4 h-4" />
              ) : (
                item.label
              )}
            </Link>
          ) : (
            <span
              className={cn(
                'text-gray-500',
                index === allItems.length - 1 && 'text-gray-900 font-medium'
              )}
            >
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
} 