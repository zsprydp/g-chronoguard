import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import SignIn from './components/SignIn';
import Dashboard from './components/Dashboard';
import DashboardNavigation from './components/DashboardNavigation';
import AppointmentsPage from './components/AppointmentsPage';
import BillingPage from './components/BillingPage';
import SettingsPage from './components/SettingsPage';
import type { MonthlyGoal } from './types';

type DashboardView = 'dashboard' | 'appointments' | 'billing' | 'settings';

// Move mockGoal here to manage state centrally
const initialMockGoal: MonthlyGoal = {
    title: 'October Revenue Goal',
    current: 12450,
    goal: 15000,
    currency: 'USD',
};

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'signin' | 'dashboard'>('landing');
  const [dashboardView, setDashboardView] = useState<DashboardView>('dashboard');
  // Lifted state for monthly goal
  const [monthlyGoal, setMonthlyGoal] = useState<MonthlyGoal>(initialMockGoal);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would perform authentication here
    setView('dashboard');
  };

  const handleNavigateToSignIn = () => {
    setView('signin');
  };
  
  const handleBackToLanding = () => {
    setView('landing');
  };

  // Handler to update the goal from a child component
  const handleGoalUpdate = (newGoalAmount: number) => {
    setMonthlyGoal(prevGoal => ({
        ...prevGoal,
        goal: newGoalAmount,
    }));
  };

  const renderDashboardContent = () => {
    switch (dashboardView) {
      case 'appointments':
        return <AppointmentsPage />;
      case 'billing':
        return <BillingPage />;
      case 'settings':
        // Pass down current goal and update handler
        return <SettingsPage currentGoal={monthlyGoal} onGoalUpdate={handleGoalUpdate} />;
      case 'dashboard':
      default:
        // Pass down current goal
        return <Dashboard goal={monthlyGoal} />;
    }
  };

  switch (view) {
    case 'signin':
      return <SignIn onLogin={handleLogin} onBack={handleBackToLanding} />;
    case 'dashboard':
      return (
        <div className="bg-background dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen flex">
          <DashboardNavigation 
            currentView={dashboardView}
            onNavigate={setDashboardView}
          />
          <main className="flex-1 p-4 sm:p-6 lg:p-10 overflow-y-auto">
            {renderDashboardContent()}
          </main>
        </div>
      );
    case 'landing':
    default:
      return <LandingPage onSignInClick={handleNavigateToSignIn} />;
  }
};

export default App;