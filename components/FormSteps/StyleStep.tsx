import React from 'react';
import { STYLES } from '../../constants';
import { StepProps } from '../../types';

export const StyleStep: React.FC<StepProps> = ({ onNext, onBack, currentValue }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-slate-900">How do you like to learn?</h2>
        <p className="text-slate-500 mt-2">Everyone learns differently.</p>
      </div>

      <div className="grid gap-4">
        {STYLES.map((style) => {
          const Icon = style.icon;
          const isSelected = currentValue === style.value;

          return (
            <button
              key={style.value}
              onClick={() => onNext({ style: style.value })}
              className={`flex items-center p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                isSelected 
                  ? 'border-teal-500 bg-teal-50/50 shadow-md' 
                  : 'border-slate-100 bg-white hover:border-teal-200 hover:shadow-sm'
              }`}
            >
              <div className={`p-3 rounded-lg mr-4 ${isSelected ? 'bg-teal-100 text-teal-600' : 'bg-slate-100 text-slate-500'}`}>
                <Icon size={24} />
              </div>
              <div>
                <h3 className={`font-bold ${isSelected ? 'text-teal-900' : 'text-slate-900'}`}>
                  {style.label}
                </h3>
                <p className="text-slate-500 text-sm">{style.description}</p>
              </div>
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