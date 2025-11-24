import React from 'react';
import { LEVELS } from '../../constants';
import { StepProps } from '../../types';
import { CheckCircle2 } from 'lucide-react';

export const LevelStep: React.FC<StepProps> = ({ onNext, currentValue }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">What is your current English level?</h2>
        <p className="text-slate-500 mt-2">Help us find apps that match your proficiency.</p>
      </div>
      
      <div className="grid gap-4">
        {LEVELS.map((level) => {
          const Icon = level.icon;
          const isSelected = currentValue === level.value;
          
          return (
            <button
              key={level.value}
              onClick={() => onNext({ level: level.value })}
              className={`relative flex items-center p-6 rounded-2xl border-2 text-left transition-all duration-200 hover:scale-[1.01] ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50 shadow-md' 
                  : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className={`p-3 rounded-full mr-4 ${isSelected ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                <Icon size={24} />
              </div>
              <div className="flex-1">
                <h3 className={`font-semibold text-lg ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>
                  {level.label}
                </h3>
                <p className="text-slate-500 text-sm">{level.description}</p>
              </div>
              {isSelected && <CheckCircle2 className="text-blue-600 ml-4" size={24} />}
            </button>
          );
        })}
      </div>
    </div>
  );
};