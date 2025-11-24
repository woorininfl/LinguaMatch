import React, { useState } from 'react';
import { UserPreferences, AppRecommendation, ProficiencyLevel, LearningGoal, LearningStyle, Budget } from './types';
import { getAppRecommendations } from './services/geminiService';
import { LevelStep } from './components/FormSteps/LevelStep';
import { GoalStep } from './components/FormSteps/GoalStep';
import { StyleStep } from './components/FormSteps/StyleStep';
import { BudgetStep } from './components/FormSteps/BudgetStep';
import { ResultsView } from './components/ResultsView';
import { Loader } from './components/Loader';
import { Sparkles, GraduationCap } from 'lucide-react';

function App() {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<AppRecommendation[]>([]);
  
  const [prefs, setPrefs] = useState<UserPreferences>({
    level: ProficiencyLevel.BEGINNER,
    goal: LearningGoal.SPEAKING,
    style: LearningStyle.GAMIFIED,
    budget: Budget.FREE,
  });

  const updatePrefs = (data: Partial<UserPreferences>) => {
    setPrefs(prev => ({ ...prev, ...data }));
    handleNext();
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      fetchRecommendations();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(prev => prev - 1);
  };

  const fetchRecommendations = async () => {
    setIsLoading(true);
    try {
      // Small delay to ensure state is updated before api call (though usually fine in this flow)
      // and to let the UI transition smoothly.
      const results = await getAppRecommendations(prefs);
      setRecommendations(results);
    } catch (error) {
      console.error("Failed to get recommendations", error);
      // Fallback or error state could be handled here
      alert("Something went wrong while fetching recommendations. Please try again.");
      setStep(3); // Go back to last step
    } finally {
      setIsLoading(false);
    }
  };

  const resetFlow = () => {
    setStep(0);
    setRecommendations([]);
    setIsLoading(false);
  };

  const renderContent = () => {
    if (isLoading) return <Loader />;
    
    if (recommendations.length > 0) {
      return <ResultsView recommendations={recommendations} prefs={prefs} onReset={resetFlow} />;
    }

    return (
      <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden min-h-[500px] flex flex-col">
        {/* Progress Bar */}
        <div className="h-2 bg-slate-100 w-full">
          <div 
            className="h-full bg-gradient-to-r from-blue-500 to-teal-400 transition-all duration-500 ease-out"
            style={{ width: `${((step + 1) / 4) * 100}%` }}
          />
        </div>

        <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
          {step === 0 && <LevelStep onNext={updatePrefs} currentValue={prefs.level} />}
          {step === 1 && <GoalStep onNext={updatePrefs} onBack={handleBack} currentValue={prefs.goal} />}
          {step === 2 && <StyleStep onNext={updatePrefs} onBack={handleBack} currentValue={prefs.style} />}
          {step === 3 && <BudgetStep onNext={(d) => { setPrefs(p => ({...p, ...d})); fetchRecommendations(); }} onBack={handleBack} currentValue={prefs.budget} />}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-200 selection:text-blue-900 font-sans">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={resetFlow}>
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Sparkles size={20} />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-teal-500">
              LinguaMatch
            </h1>
          </div>
          {step < 4 && !isLoading && recommendations.length === 0 && (
             <div className="text-sm font-medium text-slate-500">
               Step {step + 1} of 4
             </div>
          )}
        </div>
      </header>

      <main className="py-12 px-4">
        {recommendations.length === 0 && !isLoading && (
          <div className="text-center mb-10 animate-in fade-in slide-in-from-top-4 duration-700">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Find Your Perfect <br className="md:hidden" />
              <span className="text-blue-600">English App</span>
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Stop wasting time downloading apps that don't work. Let our AI analyze the Play Store to find the best tools for 
              <span className="font-semibold text-slate-800 mx-1">your</span> learning style.
            </p>
          </div>
        )}
        
        {renderContent()}
      </main>

      <footer className="py-8 text-center text-slate-400 text-sm">
        <p>© {new Date().getFullYear()} LinguaMatch. Powered by Google Gemini.</p>
      </footer>
    </div>
  );
}

export default App;