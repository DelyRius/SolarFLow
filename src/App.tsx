import { useState } from 'react';
import PvCalculator from './pages/PvCalculator';
import Dashboard from './pages/Dashboard';
import { Toaster } from "@/components/ui/sonner";

export default function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'calculator'>('dashboard');
  const [projectToLoad, setProjectToLoad] = useState<any>(null);

  const handleNewProject = () => {
    setProjectToLoad(null);
    setCurrentView('calculator');
  };

  const handleOpenProject = (data: any) => {
    setProjectToLoad(data);
    setCurrentView('calculator');
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-slate-50 text-slate-900 font-sans p-4 sm:p-6 md:p-8">
      {currentView === 'dashboard' ? (
        <Dashboard onNewProject={handleNewProject} onOpenProject={handleOpenProject} />
      ) : (
        <PvCalculator 
          initialData={projectToLoad} 
          onBack={() => setCurrentView('dashboard')} 
        />
      )}
      <Toaster />
    </div>
  );
}
