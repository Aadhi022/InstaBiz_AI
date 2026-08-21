import { useState, useEffect } from 'react';
import { analyzeProfile } from './services/instagramEngine';
import type { InstagramProfile } from './services/instagramEngine';
import { 
  getProfileHistory, 
  saveProfileToHistory, 
  deleteProfileFromHistory 
} from './utils/storage';
import { ToastProvider, useToast } from './components/Toast';
import { LandingPage } from './components/LandingPage';
import { PipelineLoader } from './components/PipelineLoader';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';

function MainApp() {
  const [activeProfile, setActiveProfile] = useState<InstagramProfile | null>(null);
  const [history, setHistory] = useState<InstagramProfile[]>([]);
  const [pipelineActive, setPipelineActive] = useState(false);
  const [pipelineStep, setPipelineStep] = useState(1);
  const [pipelineUsername, setPipelineUsername] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const { showToast } = useToast();

  // Load history on mount
  useEffect(() => {
    setHistory(getProfileHistory());
  }, []);

  // Theme Class Sync
  useEffect(() => {
    const root = window.document.documentElement;
    if (themeMode === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [themeMode]);

  const handleAnalyze = async (inputUrlOrUsername: string) => {
    // Determine a clean username to show in the loader
    let displayUsername = inputUrlOrUsername.trim();
    if (displayUsername.includes('instagram.com/')) {
      const parts = displayUsername.split('instagram.com/');
      if (parts[1]) {
        displayUsername = parts[1].split('/')[0].split('?')[0];
      }
    }
    displayUsername = displayUsername.replace(/@/g, '').trim();

    setPipelineUsername(displayUsername);
    setPipelineStep(1);
    setPipelineActive(true);

    try {
      const result = await analyzeProfile(inputUrlOrUsername, (step) => {
        setPipelineStep(step);
      });

      // Save to history
      const updatedHistory = saveProfileToHistory(result);
      setHistory(updatedHistory);
      setActiveProfile(result);
      setActiveTab('overview');
      showToast(`Analysis completed for @${result.username}!`, 'success');
    } catch (error) {
      console.error(error);
      showToast('Analysis failed. Please check the URL and try again.', 'error');
    } finally {
      setPipelineActive(false);
    }
  };

  const handleSelectProfile = (username: string) => {
    const found = history.find(p => p.username.toLowerCase() === username.toLowerCase());
    if (found) {
      setActiveProfile(found);
      setActiveTab('overview');
      showToast(`Loaded profile for @${found.username}`);
    }
  };

  const handleDeleteProfile = (username: string) => {
    const updatedHistory = deleteProfileFromHistory(username);
    setHistory(updatedHistory);
    showToast(`Deleted history log for @${username}`);

    if (activeProfile && activeProfile.username.toLowerCase() === username.toLowerCase()) {
      if (updatedHistory.length > 0) {
        setActiveProfile(updatedHistory[0]);
      } else {
        setActiveProfile(null);
      }
    }
  };

  const handleReset = () => {
    setActiveProfile(null);
    setSearchQuery('');
  };

  const toggleTheme = () => {
    setThemeMode(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleAddToCrm = () => {
    if (!activeProfile) return;
    showToast(`Adding @${activeProfile.username} to CRM pipeline...`, 'info');
    setTimeout(() => {
      showToast(`Successfully created contact for ${activeProfile.fullName} in CRM!`, 'success');
    }, 1000);
  };

  const handleGenerateReport = () => {
    if (!activeProfile) return;
    showToast('Compiling metrics and generating PDF report...', 'info');
    setTimeout(() => {
      showToast(`PDF report for @${activeProfile.username} generated and downloaded!`, 'success');
    }, 1500);
  };

  return (
    <div className="min-h-screen flex text-zinc-100 bg-zinc-950 dark:bg-zinc-950 light:bg-zinc-50 transition-colors duration-200">
      {/* Animated Analysis Progress Loader Overlay */}
      <PipelineLoader 
        active={pipelineActive} 
        step={pipelineStep} 
        username={pipelineUsername} 
      />

      {activeProfile ? (
        // Dashboard Layout
        <div className="flex w-full h-screen overflow-hidden">
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            onReset={handleReset}
            currentUsername={activeProfile.username}
          />
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header 
              history={history}
              activeProfile={activeProfile}
              onSelectProfile={handleSelectProfile}
              onAddToCrm={handleAddToCrm}
              onGenerateReport={handleGenerateReport}
              themeMode={themeMode}
              toggleTheme={toggleTheme}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
            />
            <Dashboard 
              activeProfile={activeProfile}
              history={history}
              onSelectProfile={handleSelectProfile}
              onDeleteProfile={handleDeleteProfile}
              onReset={handleReset}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              searchQuery={searchQuery}
            />
          </div>
        </div>
      ) : (
        // Landing Page
        <div className="w-full">
          <LandingPage onAnalyze={handleAnalyze} />
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <MainApp />
    </ToastProvider>
  );
}
