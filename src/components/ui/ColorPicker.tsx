import React from 'react';
import { cn } from '@/lib/utils';

interface ColorPickerProps {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  className?: string;
  showLabel?: boolean;
  label?: string;
  presetColors?: string[];
}

const defaultColors = [
  '#000000', '#FFFFFF', '#FF0000', '#00FF00', '#0000FF',
  '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080',
  '#008000', '#FFC0CB', '#A52A2A', '#808080', '#C0C0C0'
];

export function ColorPicker({ 
  value, 
  onValueChange, 
  disabled = false,
  className,
  showLabel = false,
  label = 'Cor',
  presetColors = defaultColors
}: ColorPickerProps) {
  return (
    <div className={cn('space-y-2', className)}>
      {showLabel && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      
      <div className="flex items-center space-x-3">
        <input
          type="color"
          value={value}
          onChange={(e) => onValueChange(e.target.value)}
          disabled={disabled}
          className={cn(
            'w-10 h-10 rounded border border-gray-300 cursor-pointer',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
        
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onValueChange(e.target.value)}
            disabled={disabled}
            placeholder="#000000"
            className={cn(
              'w-full px-3 py-2 border border-gray-300 rounded-md text-sm',
              disabled && 'opacity-50 cursor-not-allowed'
            )}
          />
        </div>
      </div>

      {presetColors.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {presetColors.map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => !disabled && onValueChange(color)}
              disabled={disabled}
              className={cn(
                'w-6 h-6 rounded border-2 border-gray-300 hover:scale-110 transition-transform',
                value === color && 'border-gray-600',
                disabled && 'opacity-50 cursor-not-allowed'
              )}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      )}
    </div>
  );
} 