import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Home } from './pages/Home';
import { Withdraw } from './pages/Withdraw';
import { CreateTask } from './pages/CreateTask';
import { Profile } from './pages/Profile';
import { Leaderboard } from './pages/Leaderboard';
import { History } from './pages/History';
import { ContactGain } from './pages/ContactGain';
import { Referral } from './pages/Referral';
import { Auth } from './pages/Auth';
import { Page, User } from './types';

export const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activePage, setActivePage] = useState<Page>(Page.HOME);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [balance, setBalance] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check local storage or system preference
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
    
    // Check for mock session
    const savedUser = localStorage.getItem('stackup_user');
    if (savedUser) {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setBalance(user.balance);
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setBalance(user.balance);
    localStorage.setItem('stackup_user', JSON.stringify(user));
    setActivePage(Page.HOME);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setBalance(0);
    localStorage.removeItem('stackup_user');
    setActivePage(Page.HOME);
  };

  if (!currentUser) {
      return <Auth onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activePage) {
      case Page.HOME:
        return <Home user={currentUser} balance={balance} setBalance={setBalance} setPage={setActivePage} />;
      case Page.WITHDRAW:
        return <Withdraw balance={balance} setBalance={setBalance} />;
      case Page.CREATE:
        return <CreateTask />;
      case Page.PROFILE:
        return <Profile />;
      case Page.LEADERBOARD:
        return <Leaderboard />;
      case Page.HISTORY:
        return <History />;
      case Page.CONTACT_GAIN:
        return <ContactGain user={currentUser} />;
      case Page.REFERRAL:
        return <Referral user={currentUser} />;
      default:
        return <Home user={currentUser} balance={balance} setBalance={setBalance} setPage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] dark:bg-dark text-black dark:text-white transition-colors duration-200">
      <Sidebar 
        activePage={activePage} 
        setPage={setActivePage} 
        isOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        isDarkMode={isDarkMode}
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
      />

      {/* Main Content Wrapper - Pushed right on desktop */}
      <div className="lg:pl-72 min-h-screen flex flex-col transition-all duration-300">
        
        {/* Global Header (Mobile + Desktop) */}
        <header className="bg-white/90 dark:bg-dark-card/90 backdrop-blur-md border-b-2 border-black dark:border-primary p-4 flex justify-between items-center sticky top-0 z-30 transition-all">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setSidebarOpen(true)} 
              className="lg:hidden p-2 border-2 border-black dark:border-primary active:bg-gray-200 dark:active:bg-gray-700 text-black dark:text-white rounded-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth="3" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <span className="lg:hidden font-display font-black text-xl italic uppercase text-black dark:text-white tracking-tighter">StackUp</span>
            {/* Desktop spacer or breadcrumb could go here */}
          </div>
          
          <div className="flex items-center gap-3">
            <div className="font-black bg-primary text-white px-3 py-1.5 border-2 border-black dark:border-white shadow-neo-sm text-sm rounded-none">
                {balance.toLocaleString()} pts
            </div>
            
            <button 
                onClick={() => setActivePage(Page.PROFILE)}
                className="relative w-10 h-10 rounded-full border-2 border-black dark:border-white overflow-hidden bg-gray-200 hover:scale-105 transition-transform active:scale-95 shadow-sm"
                title="View Profile"
            >
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.avatar}`} alt="Avatar" className="w-full h-full object-cover" />
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
             {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
};