import React from 'react';
import { Page } from '../types';

interface SidebarProps {
  activePage: Page;
  setPage: (page: Page) => void;
  isOpen: boolean;
  closeSidebar: () => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
  onLogout: () => void;
}

const NavItem = ({ 
  label, 
  page, 
  active, 
  onClick,
  icon,
  badge
}: { 
  label: string; 
  page: Page; 
  active: boolean; 
  onClick: () => void;
  icon: React.ReactNode;
  badge?: string;
}) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-3 mb-2 flex items-center justify-between transition-all font-bold border-2 rounded-none ${
      active 
        ? 'bg-primary text-white border-black dark:border-white shadow-neo' 
        : 'bg-transparent text-gray-600 dark:text-gray-300 border-transparent hover:bg-gray-100 dark:hover:bg-gray-800 hover:border-gray-200 dark:hover:border-gray-700'
    }`}
  >
    <div className="flex items-center space-x-3">
      <span className="w-6 h-6">{icon}</span>
      <span>{label}</span>
    </div>
    {badge && (
      <span className={`text-xs px-2 py-0.5 border border-black dark:border-white ${active ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
        {badge}
      </span>
    )}
  </button>
);

// Icons
const Icons = {
  Home: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
  Withdraw: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Create: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>,
  Profile: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  History: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>,
  Leaderboard: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  Contact: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Referral: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Moon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>,
  Sun: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>,
  Logout: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
};

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setPage, isOpen, closeSidebar, isDarkMode, toggleTheme, onLogout }) => {
  const handleNav = (p: Page) => {
    setPage(p);
    closeSidebar();
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar Content */}
      <aside 
        className={`fixed top-0 left-0 h-full w-72 bg-white dark:bg-dark border-r-2 border-black dark:border-primary z-50 transform transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6 flex items-center space-x-2">
           <div className="w-8 h-8 bg-primary border-2 border-black dark:border-white shadow-neo-hover"></div>
           <h1 className="text-2xl font-display font-black text-black dark:text-white italic uppercase tracking-tighter">
            StackUp
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-2">
          <div className="mb-6">
            <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Main</p>
            <NavItem 
                label="Tasks Feed" 
                page={Page.HOME} 
                active={activePage === Page.HOME} 
                onClick={() => handleNav(Page.HOME)}
                icon={Icons.Home}
                badge="12"
            />
            <NavItem 
                label="Contact Gain" 
                page={Page.CONTACT_GAIN} 
                active={activePage === Page.CONTACT_GAIN} 
                onClick={() => handleNav(Page.CONTACT_GAIN)}
                icon={Icons.Contact}
                badge="HOT"
            />
             <NavItem 
                label="Referrals" 
                page={Page.REFERRAL} 
                active={activePage === Page.REFERRAL} 
                onClick={() => handleNav(Page.REFERRAL)}
                icon={Icons.Referral}
                badge="Earn"
            />
            <NavItem 
                label="Withdraw" 
                page={Page.WITHDRAW} 
                active={activePage === Page.WITHDRAW} 
                onClick={() => handleNav(Page.WITHDRAW)}
                icon={Icons.Withdraw}
            />
            <NavItem 
                label="Post Task" 
                page={Page.CREATE} 
                active={activePage === Page.CREATE} 
                onClick={() => handleNav(Page.CREATE)}
                icon={Icons.Create}
            />
          </div>

          <div className="mb-6">
            <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Account</p>
            <NavItem 
                label="Profile" 
                page={Page.PROFILE} 
                active={activePage === Page.PROFILE} 
                onClick={() => handleNav(Page.PROFILE)}
                icon={Icons.Profile}
            />
             <NavItem 
                label="Wallet History" 
                page={Page.HISTORY} 
                active={activePage === Page.HISTORY} 
                onClick={() => handleNav(Page.HISTORY)}
                icon={Icons.History}
            />
             <NavItem 
                label="Leaderboard" 
                page={Page.LEADERBOARD} 
                active={activePage === Page.LEADERBOARD} 
                onClick={() => handleNav(Page.LEADERBOARD)}
                icon={Icons.Leaderboard}
            />
          </div>
        </nav>

        {/* Theme Toggle & Wallet & Logout */}
        <div className="p-4 flex flex-col gap-4 border-t-2 border-gray-100 dark:border-gray-800">
             <button 
                onClick={toggleTheme}
                className="flex items-center justify-between w-full px-4 py-2 border-2 border-black dark:border-white bg-gray-100 dark:bg-gray-800 text-black dark:text-white font-bold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
             >
                <span className="text-sm uppercase">Theme</span>
                <span className="w-5 h-5">{isDarkMode ? Icons.Sun : Icons.Moon}</span>
             </button>

             <button 
                onClick={onLogout}
                className="flex items-center justify-center w-full px-4 py-2 border-2 border-red-500 bg-red-50 text-red-500 font-bold hover:bg-red-500 hover:text-white transition-colors shadow-neo-sm"
             >
                <span className="w-5 h-5 mr-2">{Icons.Logout}</span>
                <span className="text-sm uppercase">Logout</span>
             </button>
        </div>
      </aside>
    </>
  );
};