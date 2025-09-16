
import React, { useState, useCallback } from 'react';
import type { Participant, User, ParticipantStatus } from './types';
import LoginScreen from './components/LoginScreen';
import DashboardScreen from './components/DashboardScreen';
import EvaluationScreen from './components/EvaluationScreen';
import Header from './components/Header';
import { login as loginService } from './services/googleSheetService';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedParticipant, setSelectedParticipant] = useState<ParticipantStatus | null>(null);
  const [view, setView] = useState<'login' | 'dashboard' | 'evaluation'>('login');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleLogin = useCallback(async (username: string, password: string) => {
    setIsLoading(true);
    setError('');
    try {
      const user = await loginService(username, password);
      if (user) {
        setCurrentUser(user);
        setView('dashboard');
      } else {
        setError('Credenciales incorrectas. Verifique el usuario y/o contraseña.');
      }
    } catch (err) {
      setError('Error al iniciar sesión. Inténtelo de nuevo más tarde.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setView('login');
    setSelectedParticipant(null);
  }, []);

  const handleSelectParticipant = useCallback((participant: ParticipantStatus) => {
    setSelectedParticipant(participant);
    setView('evaluation');
  }, []);

  const handleBackToDashboard = useCallback(() => {
    setSelectedParticipant(null);
    setView('dashboard');
  }, []);
  
  const renderContent = () => {
    if (!currentUser || view === 'login') {
      return <LoginScreen onLogin={handleLogin} error={error} isLoading={isLoading} />;
    }

    switch (view) {
      case 'dashboard':
        return <DashboardScreen user={currentUser} onSelectParticipant={handleSelectParticipant} />;
      case 'evaluation':
        if (selectedParticipant) {
          return <EvaluationScreen participant={selectedParticipant} user={currentUser} onBack={handleBackToDashboard} />;
        }
        // Fallback to dashboard if no participant is selected
        handleBackToDashboard();
        return null;
      default:
        return <LoginScreen onLogin={handleLogin} error={error} isLoading={isLoading} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f0f8ff] font-sans">
      <Header user={currentUser} onLogout={handleLogout} />
      <main className="p-4 sm:p-6 md:p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;