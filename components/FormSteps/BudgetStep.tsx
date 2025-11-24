import React from 'react';
import { BUDGETS } from '../../constants';
import { StepProps } from '../../types';
import { Button } from '../ui/Button';

export const BudgetStep: React.FC<StepProps> = ({ onNext, onBack, currentValue }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Any budget constraints?</h2>
        <p className="text-slate-500 mt-2">We'll find the best value for you.</p>
      </div>

      <div className="grid gap-3">
        {BUDGETS.map((budget) => {
          const Icon = budget.icon;
          const isSelected = currentValue === budget.value;

          return (
            <button
              key={budget.value}
              onClick={() => onNext({ budget: budget.value })}
              className={`flex items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                isSelected 
                  ? 'border-indigo-500 bg-indigo-50 shadow-md ring-1 ring-indigo-500' 
                  : 'border-slate-200 bg-white hover:border-indigo-200'
              }`}
            >
               <div className={`p-2 rounded-md mr-4 ${isSelected ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'}`}>
                <Icon size={20} />
              </div>
              <span className={`font-medium ${isSelected ? 'text-indigo-900' : 'text-slate-700'}`}>
                {budget.label}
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