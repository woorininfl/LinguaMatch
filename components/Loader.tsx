import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] animate-in fade-in duration-500">
      <div className="relative">
        <div className="absolute inset-0 bg-blue-500 blur-2xl opacity-20 rounded-full animate-pulse"></div>
        <Loader2 size={64} className="text-blue-600 animate-spin relative z-10" />
      </div>
      <h3 className="mt-8 text-xl font-semibold text-slate-800">Analyzing thousands of apps...</h3>
      <p className="text-slate-500 mt-2 text-center max-w-sm">
        Our AI is searching the Google Play Store for apps that match your learning style.
      </p>
    </div>
  );
};