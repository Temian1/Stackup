import React, { useState } from 'react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

const ONBOARDING_STEPS = [
  {
    title: "Welcome to StackUp",
    description: "The #1 neo-brutalist platform to earn while you scroll. Perform tasks, get paid.",
    icon: "👋",
    bg: "bg-yellow-100",
    border: "border-yellow-400"
  },
  {
    title: "Complete Tasks",
    description: "Like, Follow, Comment, and Review. Simple micro-tasks that pay in points instantly.",
    icon: "⚡",
    bg: "bg-green-100",
    border: "border-green-400"
  },
  {
    title: "Viral Contact Gain",
    description: "Join our unique contact pools to get 500+ WhatsApp status views and grow your influence.",
    icon: "🚀",
    bg: "bg-orange-100",
    border: "border-orange-400"
  },
  {
    title: "Instant Cashout",
    description: "Withdraw your earnings directly to Airtime for all major networks. Fast & reliable.",
    icon: "💎",
    bg: "bg-blue-100",
    border: "border-blue-400"
  }
];

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState(0);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isLogin) {
        // If signing up, show onboarding first
        setShowOnboarding(true);
    } else {
        // If logging in, go straight to dashboard
        completeLogin();
    }
  };

  const completeLogin = () => {
    // Demo Auth Logic
    const mockUser: User = {
      id: `user-${Date.now()}`,
      name: name || 'Anonymous User',
      phone: phone || '08000000000',
      balance: isLogin ? 2450 : 500, // Sign up bonus for new users
      avatar: 'Felix', // Default
      referrals: 0
    };
    onLogin(mockUser);
  };

  const nextStep = () => {
     if (onboardingStep < ONBOARDING_STEPS.length - 1) {
         setOnboardingStep(prev => prev + 1);
     } else {
         completeLogin();
     }
  };

  // Onboarding View (Overlay)
  if (showOnboarding) {
      const currentStep = ONBOARDING_STEPS[onboardingStep];
      const progress = ((onboardingStep + 1) / ONBOARDING_STEPS.length) * 100;

      return (
        <div className="fixed inset-0 bg-[#f0fdf4] dark:bg-dark z-50 flex flex-col">
            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-800">
                <div 
                    className="h-full bg-primary transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto w-full animate-slide-up">
                <div key={onboardingStep} className="animate-slide-up flex flex-col items-center w-full">
                    <div className={`w-40 h-40 rounded-full border-4 border-black dark:border-white flex items-center justify-center text-7xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-8 ${currentStep.bg} ${currentStep.border} transition-colors duration-300`}>
                        {currentStep.icon}
                    </div>
                    
                    <h2 className="text-4xl font-display font-black uppercase italic mb-4 leading-none text-black dark:text-white">
                        {currentStep.title}
                    </h2>
                    
                    <p className="text-gray-600 dark:text-gray-300 font-bold text-lg mb-12 max-w-xs">
                        {currentStep.description}
                    </p>

                    <Button fullWidth size="lg" onClick={nextStep} className="mb-4">
                        {onboardingStep === ONBOARDING_STEPS.length - 1 ? "Start Earning 🚀" : "Next Step →"}
                    </Button>
                    
                    <button 
                        onClick={completeLogin}
                        className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-black dark:hover:text-white transition-colors"
                    >
                        Skip Intro
                    </button>
                </div>
            </div>
            
            <div className="p-6 text-center text-[10px] font-bold text-gray-400 uppercase">
                Step {onboardingStep + 1} of {ONBOARDING_STEPS.length}
            </div>
        </div>
      );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-orange-50 dark:bg-dark transition-colors duration-200">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
           <h1 className="text-4xl font-display font-black italic uppercase tracking-tighter text-black dark:text-white mb-2">StackUp</h1>
           <p className="font-bold text-gray-500">Earn. Grow. Dominate.</p>
        </div>

        <Card className="border-4 !shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-white dark:bg-dark-card">
           <div className="flex mb-6 border-b-2 border-black dark:border-gray-700 pb-2">
              <button 
                onClick={() => setIsLogin(true)}
                className={`flex-1 font-black uppercase pb-2 transition-all ${isLogin ? 'text-primary border-b-4 border-primary translate-y-[9px]' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Login
              </button>
              <button 
                onClick={() => setIsLogin(false)}
                className={`flex-1 font-black uppercase pb-2 transition-all ${!isLogin ? 'text-secondary border-b-4 border-secondary translate-y-[9px]' : 'text-gray-400 hover:text-gray-600'}`}
              >
                Join Now
              </button>
           </div>

           <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="animate-slide-up">
                   <label className="block font-bold text-xs uppercase mb-1 text-black dark:text-white">Username</label>
                   <input 
                      type="text" 
                      required 
                      className="w-full border-2 border-black dark:border-gray-600 p-3 font-bold focus:outline-none focus:shadow-neo dark:focus:border-primary transition-all bg-white dark:bg-dark text-black dark:text-white"
                      placeholder="e.g. CryptoKing"
                      value={name}
                      onChange={e => setName(e.target.value)}
                   />
                </div>
              )}
              
              <div>
                 <label className="block font-bold text-xs uppercase mb-1 text-black dark:text-white">WhatsApp Number</label>
                 <input 
                    type="tel" 
                    required 
                    className="w-full border-2 border-black dark:border-gray-600 p-3 font-bold focus:outline-none focus:shadow-neo dark:focus:border-primary transition-all bg-white dark:bg-dark text-black dark:text-white"
                    placeholder="08012345678"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                 />
              </div>

              <div>
                 <label className="block font-bold text-xs uppercase mb-1 text-black dark:text-white">Password</label>
                 <input 
                    type="password" 
                    required 
                    className="w-full border-2 border-black dark:border-gray-600 p-3 font-bold focus:outline-none focus:shadow-neo dark:focus:border-primary transition-all bg-white dark:bg-dark text-black dark:text-white"
                    placeholder="••••••••"
                 />
              </div>

              <div className="pt-4">
                <Button fullWidth size="lg">
                   {isLogin ? 'Access Dashboard' : 'Start Earning'}
                </Button>
              </div>
           </form>

           <p className="mt-4 text-xs text-center font-bold text-gray-400">
             By continuing, you agree to our Terms of Service.
           </p>
        </Card>
      </div>
    </div>
  );
};