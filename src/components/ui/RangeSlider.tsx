import React from 'react';
import { cn } from '@/lib/utils';

interface RangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
  step?: number;
  disabled?: boolean;
  className?: string;
  showLabels?: boolean;
  minLabel?: string;
  maxLabel?: string;
  showValues?: boolean;
}

export function RangeSlider({ 
  min, 
  max, 
  value, 
  onValueChange, 
  step = 1,
  disabled = false,
  className,
  showLabels = false,
  minLabel = 'Mínimo',
  maxLabel = 'Máximo',
  showValues = false
}: RangeSliderProps) {
  const [minValue, maxValue] = value;

  const handleMinChange = (newMin: number) => {
    if (newMin <= maxValue) {
      onValueChange([newMin, maxValue]);
    }
  };

  const handleMaxChange = (newMax: number) => {
    if (newMax >= minValue) {
      onValueChange([minValue, newMax]);
    }
  };

  const minPercentage = ((minValue - min) / (max - min)) * 100;
  const maxPercentage = ((maxValue - min) / (max - min)) * 100;

  return (
    <div className={cn('space-y-4', className)}>
      {showLabels && (
        <div className="flex justify-between text-sm text-gray-600">
          <span>{minLabel}</span>
          <span>{maxLabel}</span>
        </div>
      )}

      <div className="relative">
        <div className="h-2 bg-gray-200 rounded-full">
          <div
            className="absolute h-2 bg-blue-600 rounded-full"
            style={{
              left: `${minPercentage}%`,
              width: `${maxPercentage - minPercentage}%`,
            }}
          />
        </div>

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={minValue}
          onChange={(e) => handleMinChange(Number(e.target.value))}
          disabled={disabled}
          className={cn(
            'absolute top-0 w-full h-2 opacity-0 cursor-pointer',
            disabled && 'cursor-not-allowed'
          )}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={maxValue}
          onChange={(e) => handleMaxChange(Number(e.target.value))}
          disabled={disabled}
          className={cn(
            'absolute top-0 w-full h-2 opacity-0 cursor-pointer',
            disabled && 'cursor-not-allowed'
          )}
        />

        <div
          className="absolute top-1/2 w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow transform -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${minPercentage}%` }}
        />
        <div
          className="absolute top-1/2 w-4 h-4 bg-blue-600 border-2 border-white rounded-full shadow transform -translate-y-1/2 -translate-x-1/2"
          style={{ left: `${maxPercentage}%` }}
        />
      </div>

      {showValues && (
        <div className="flex justify-between text-sm text-gray-600">
          <span>{minValue}</span>
          <span>{maxValue}</span>
        </div>
      )}
    </div>
  );
} 