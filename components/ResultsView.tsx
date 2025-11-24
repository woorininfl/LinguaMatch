import React from 'react';
import { AppRecommendation, UserPreferences } from '../types';
import { Button } from './ui/Button';
import { Star, ExternalLink, RefreshCw, Trophy } from 'lucide-react';

interface ResultsViewProps {
  recommendations: AppRecommendation[];
  prefs: UserPreferences;
  onReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ recommendations, prefs, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-in fade-in zoom-in-95 duration-700">
      
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-green-100 text-green-700 rounded-full mb-4">
          <Trophy size={32} />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Your Personalized Picks</h2>
        <p className="text-slate-600 max-w-xl mx-auto">
          Based on your goal to <span className="font-semibold text-blue-600">{prefs.goal}</span> at a <span className="font-semibold text-blue-600">{prefs.level}</span> level.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {recommendations.map((app, idx) => (
          <div 
            key={app.id} 
            className="group relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all duration-300 flex flex-col"
            style={{ animationDelay: `${idx * 150}ms` }}
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{app.name}</h3>
                <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mt-1">{app.developer}</p>
              </div>
              <div className="flex items-center bg-yellow-50 px-2 py-1 rounded-lg border border-yellow-100">
                <Star size={16} className="text-yellow-500 fill-yellow-500 mr-1" />
                <span className="font-bold text-yellow-700 text-sm">{app.rating}</span>
              </div>
            </div>

            <p className="text-slate-600 mb-4 text-sm leading-relaxed flex-grow">
              {app.description}
            </p>

            <div className="bg-blue-50/50 rounded-xl p-3 mb-6 border border-blue-100/50">
              <p className="text-xs font-semibold text-blue-800 mb-1">Why it fits you:</p>
              <p className="text-sm text-blue-600 italic">"{app.reason}"</p>
            </div>

            <a 
              href={app.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-auto block"
            >
              <Button variant="primary" fullWidth className="group-hover:bg-blue-600">
                <span>View on Play Store</span>
                <ExternalLink size={18} className="ml-2" />
              </Button>
            </a>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onReset} size="lg">
          <RefreshCw size={20} className="mr-2" />
          Start Over
        </Button>
      </div>
    </div>
  );
};