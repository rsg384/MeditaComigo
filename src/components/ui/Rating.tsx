import React from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface RatingProps {
  value: number;
  max?: number;
  onValueChange?: (value: number) => void;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-5 h-5',
  lg: 'w-6 h-6',
};

export function Rating({ 
  value, 
  max = 5, 
  onValueChange, 
  disabled = false,
  size = 'md',
  showValue = false,
  className 
}: RatingProps) {
  const stars = Array.from({ length: max }, (_, index) => index + 1);

  const handleStarClick = (starValue: number) => {
    if (!disabled && onValueChange) {
      onValueChange(starValue);
    }
  };

  return (
    <div className={cn('flex items-center space-x-1', className)}>
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => handleStarClick(star)}
          disabled={disabled}
          className={cn(
            'transition-colors',
            disabled && 'cursor-not-allowed',
            !disabled && 'cursor-pointer hover:scale-110'
          )}
        >
          <Star
            className={cn(
              sizeClasses[size],
              star <= value
                ? 'text-yellow-400 fill-current'
                : 'text-gray-300'
            )}
          />
        </button>
      ))}
      
      {showValue && (
        <span className="ml-2 text-sm text-gray-600">
          {value}/{max}
        </span>
      )}
    </div>
  );
} 