import React from 'react';
import { GOALS } from '../../constants';
import { StepProps } from '../../types';

export const GoalStep: React.FC<StepProps> = ({ onNext, onBack, currentValue }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">What is your main goal?</h2>
        <p className="text-slate-500 mt-2">We'll prioritize apps that focus on this area.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {GOALS.map((goal) => {
          const Icon = goal.icon;
          const isSelected = currentValue === goal.value;
          
          return (
            <button
              key={goal.value}
              onClick={() => onNext({ goal: goal.value })}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-200 hover:scale-[1.02] aspect-square ${
                isSelected 
                  ? 'border-blue-600 bg-blue-50 shadow-md' 
                  : 'border-slate-100 bg-white hover:border-blue-200 hover:shadow-sm'
              }`}
            >
              <div className={`mb-3 p-3 rounded-full ${isSelected ? 'bg-blue-200 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                <Icon size={28} />
              </div>
              <span className={`font-semibold text-center ${isSelected ? 'text-blue-900' : 'text-slate-700'}`}>
                {goal.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="pt-4 flex justify-center">
        <button onClick={onBack} className="text-slate-400 hover:text-slate-600 font-medium text-sm">
          Back
        </button>
      </div>
    </div>
  );
};