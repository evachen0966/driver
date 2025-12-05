import React, { useState, useRef, useEffect } from 'react';
import { ChevronRight, Check } from 'lucide-react';

interface SliderButtonProps {
  label: string;
  onConfirm: () => void;
  colorClass?: string;
  disabled?: boolean;
}

export const SliderButton: React.FC<SliderButtonProps> = ({ 
  label, 
  onConfirm, 
  colorClass = 'bg-emerald-500',
  disabled = false 
}) => {
  const [sliderValue, setSliderValue] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  // Reset if label changes (new stage)
  useEffect(() => {
    setSliderValue(0);
    setConfirmed(false);
  }, [label]);

  const handleEnd = () => {
    if (disabled) return;
    if (sliderValue > 90) {
      setSliderValue(100);
      setConfirmed(true);
      onConfirm();
    } else {
      setSliderValue(0);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled || confirmed) return;
    setSliderValue(Number(e.target.value));
  };

  return (
    <div className={`relative w-full h-16 rounded-full overflow-hidden select-none ${disabled ? 'opacity-50' : ''}`}>
      {/* Background Track */}
      <div className="absolute inset-0 bg-slate-200 border-2 border-slate-300 rounded-full flex items-center justify-center">
        <span className={`text-lg font-bold text-slate-500 transition-opacity ${sliderValue > 50 ? 'opacity-0' : 'opacity-100'}`}>
          {label}
        </span>
      </div>

      {/* Filled Track */}
      <div 
        className={`absolute inset-y-0 left-0 ${colorClass} transition-all duration-75 ease-linear opacity-20`}
        style={{ width: `${sliderValue}%` }}
      />

      {/* Native Range Input for accessibility and touch handling */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={handleChange}
        onTouchEnd={handleEnd}
        onMouseUp={handleEnd}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
        disabled={disabled || confirmed}
      />

      {/* Custom Thumb / Handle Visual */}
      <div 
        className={`absolute top-1 bottom-1 h-14 w-14 rounded-full shadow-lg flex items-center justify-center z-10 pointer-events-none transition-all duration-75 bg-white border-2 border-slate-100`}
        style={{ 
          left: `calc(${sliderValue}% - ${(sliderValue / 100) * 56}px)` // Keep inside bounds
        }}
      >
         {confirmed ? <Check className={`w-8 h-8 ${colorClass.replace('bg-', 'text-')}`} /> : <ChevronRight className="w-8 h-8 text-slate-400" />}
      </div>
    </div>
  );
};