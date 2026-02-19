import React, { useState, useEffect, useRef } from 'react';
import { Task, TaskType, TaskStatus, Page, User } from '../types';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { verifyTaskWithAi } from '../services/geminiService';

interface HomeProps {
  user: User;
  balance: number;
  setBalance: React.Dispatch<React.SetStateAction<number>>;
  setPage: (page: Page) => void;
}

const MOCK_TASKS: Task[] = [
  {
    id: 'boost-1',
    title: 'Boost WhatsApp Views',
    description: 'Join the contact gain pool to get 500+ views instantly.',
    reward: 100,
    type: TaskType.WHATSAPP,
    status: TaskStatus.AVAILABLE,
    tags: ['Hot'],
    expiresIn: 'Unlimited',
    location: 'StackUp',
    linkToPage: Page.CONTACT_GAIN
  },
  {
    id: 'user-task-1',
    title: 'Subscribe to My Channel',
    description: 'Subscribe to "Crypto with King" on YouTube and turn on notifications.',
    reward: 150,
    type: TaskType.SOCIAL_SHARE,
    status: TaskStatus.AVAILABLE,
    tags: ['YouTube', 'User'],
    expiresIn: '48h',
    location: 'Online',
    url: 'https://youtube.com',
    maxParticipants: 100,
    currentParticipants: 45,
    postedBy: {
        name: 'CryptoKing',
        avatar: 'Zack',
        isVerified: true
    }
  },
  {
    id: '1',
    title: 'Follow NaijaBrandChick',
    description: 'Follow @NaijaBrandChick on IG & like 3 posts.',
    reward: 50,
    type: TaskType.SOCIAL_SHARE,
    status: TaskStatus.AVAILABLE,
    tags: ['IG'],
    expiresIn: '24h',
    location: 'Online',
    url: 'https://instagram.com/naijabrandchick',
    maxParticipants: 1000,
    currentParticipants: 842
  },
  {
    id: '2',
    title: 'Lagos Vendors WhatsApp',
    description: 'Join group via link. Stay > 24h.',
    reward: 100,
    type: TaskType.WHATSAPP,
    status: TaskStatus.AVAILABLE,
    tags: ['WhatsApp'],
    expiresIn: '48h',
    location: 'Online',
    url: 'https://chat.whatsapp.com/invite/example',
    maxParticipants: 500,
    currentParticipants: 500 // FULL - Will be hidden
  },
  {
    id: '3',
    title: 'Review Chicken Republic',
    description: '5-star review for Ikeja Mall branch on Maps.',
    reward: 250,
    type: TaskType.SEARCH,
    status: TaskStatus.AVAILABLE,
    tags: ['Maps'],
    expiresIn: '12h',
    location: 'Lagos',
    url: 'https://maps.google.com/?q=chicken+republic+ikeja',
    maxParticipants: 50,
    currentParticipants: 50 // FULL - Will be hidden
  },
  {
    id: '4',
    title: 'Comment on Tunde Ednut',
    description: 'Comment "StackUp works!" on pinned post.',
    reward: 70,
    type: TaskType.SOCIAL_SHARE,
    status: TaskStatus.AVAILABLE,
    tags: ['Influencer'],
    expiresIn: '6h',
    location: 'Online',
    url: 'https://instagram.com/mufasatundeednut',
    maxParticipants: 2000,
    currentParticipants: 150
  },
  {
    id: 'user-task-2',
    title: 'Retweet Pinned Post',
    description: 'Retweet the pinned post on my Twitter profile.',
    reward: 40,
    type: TaskType.SOCIAL_SHARE,
    status: TaskStatus.AVAILABLE,
    tags: ['Twitter', 'Easy'],
    expiresIn: '12h',
    location: 'Online',
    url: 'https://twitter.com',
    maxParticipants: 200,
    currentParticipants: 12,
    postedBy: {
        name: 'Sarah Doe',
        avatar: 'Aneka'
    }
  },
  {
    id: '5',
    title: 'Install OPay & Register',
    description: 'Use referral link, complete KYC 1.',
    reward: 500,
    type: TaskType.APP_TEST,
    status: TaskStatus.AVAILABLE,
    tags: ['Fintech'],
    expiresIn: '7d',
    location: 'Online',
    url: 'https://opay.com',
    maxParticipants: 100,
    currentParticipants: 12
  },
  {
    id: '6',
    title: 'Snap Billboard at Berger',
    description: 'Photo of new Coke billboard at Berger.',
    reward: 1000,
    type: TaskType.FIELD_WORK,
    status: TaskStatus.AVAILABLE,
    tags: ['Field'],
    expiresIn: '2d',
    location: 'Lagos',
    maxParticipants: 5,
    currentParticipants: 5 // FULL - Will be hidden
  }
];

const FILTERS = ['All', 'Social', 'WhatsApp', 'Search', 'Field', 'App'];

// Icons
const Icons = {
    Search: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" /></svg>,
    WhatsApp: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
    Advert: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" /></svg>,
    Info: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    Telegram: <svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>,
};

export const Home: React.FC<HomeProps> = ({ user, balance, setBalance, setPage }) => {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [completingTask, setCompletingTask] = useState<Task | null>(null);
  const [proofText, setProofText] = useState('');
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Banner Scrolling Logic
  const bannerRef = useRef<HTMLDivElement>(null);
  const [isBannerPaused, setIsBannerPaused] = useState(false);

  useEffect(() => {
    const banner = bannerRef.current;
    if (!banner) return;
    
    let animationId: number;
    let lastTime = 0;
    const speed = 30; // pixels per second

    const animate = (time: number) => {
        if (!isBannerPaused && banner) {
            if (lastTime !== 0) {
                const delta = (time - lastTime) / 1000;
                // Move scrollLeft
                banner.scrollLeft += speed * delta;
                
                if (banner.scrollLeft >= (banner.scrollWidth - banner.clientWidth - 1)) {
                    banner.scrollLeft = 0;
                }
            }
            lastTime = time;
        } else {
            lastTime = 0;
        }
        animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isBannerPaused]);


  // Banners Config
  const BANNERS_DATA = [
      { id: 1, title: 'Join VIP Signal Group', subtitle: 'Get daily alerts', icon: Icons.WhatsApp, color: 'bg-[#25D366]', text: 'text-white' },
      { id: 2, title: 'Advertise Here', subtitle: 'Reach 10k+ users', icon: Icons.Advert, color: 'bg-primary', text: 'text-white' },
      { id: 3, title: 'Join Telegram', subtitle: 'Community & Support', icon: Icons.Telegram, color: 'bg-[#0088cc]', text: 'text-white' },
      { id: 4, title: 'About StackUp', subtitle: 'How it works', icon: Icons.Info, color: 'bg-black dark:bg-gray-700', text: 'text-white' },
  ];
  const BANNERS = [...BANNERS_DATA, ...BANNERS_DATA, ...BANNERS_DATA, ...BANNERS_DATA, ...BANNERS_DATA, ...BANNERS_DATA];

  // Infinite Scroll Observer for Tasks
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !isLoadingMore) {
            loadMoreTasks();
        }
    }, { threshold: 0.1 });

    if (loadMoreRef.current) observer.observe(loadMoreRef.current);
    return () => observer.disconnect();
  }, [tasks, isLoadingMore]);

  const loadMoreTasks = () => {
      setIsLoadingMore(true);
      setTimeout(() => {
          const newTasks: Task[] = [
              {
                id: `more-${Date.now()}-1`,
                title: 'Watch New Music Video',
                description: 'Watch 30s of the new Wizkid video on YouTube.',
                reward: 30,
                type: TaskType.SEARCH,
                status: TaskStatus.AVAILABLE,
                tags: ['YouTube'],
                expiresIn: '5h',
                location: 'Online',
                url: 'https://youtube.com',
                maxParticipants: 500,
                currentParticipants: 120
              },
              {
                id: `more-${Date.now()}-2`,
                title: 'Join Telegram Channel',
                description: 'Join the Crypto Signals channel.',
                reward: 120,
                type: TaskType.SOCIAL_SHARE,
                status: TaskStatus.AVAILABLE,
                tags: ['Telegram'],
                expiresIn: '24h',
                location: 'Online',
                url: 'https://telegram.org'
              }
          ];
          setTasks(prev => [...prev, ...newTasks]);
          setIsLoadingMore(false);
      }, 1500);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
          setProofFile(e.target.files[0]);
      }
  };

  const startTask = (task: Task) => {
      if (task.linkToPage) {
          setPage(task.linkToPage);
          return;
      }
      setCompletingTask(task);
  }

  const handleCompleteTask = async () => {
    if (!completingTask) return;
    setVerifying(true);
    
    // Simulate verification
    setTimeout(async () => {
        const fullProof = `${proofText} [File: ${proofFile?.name || 'No file'}]`;
        const result = await verifyTaskWithAi(completingTask.description, fullProof);
        if (result.verified) {
            setBalance(prev => prev + completingTask.reward);
            setTasks(prev => prev.map(t => t.id === completingTask.id ? { ...t, status: TaskStatus.COMPLETED } : t));
            setCompletingTask(null);
            setProofText('');
            setProofFile(null);
        } else {
            alert(`Verification failed: ${result.message}`);
        }
        setVerifying(false);
    }, 1500);
  };

  const filteredTasks = tasks.filter(t => {
      // 1. Filter out full tasks (Closed)
      if (t.maxParticipants && t.currentParticipants && t.currentParticipants >= t.maxParticipants) {
          return false;
      }

      // 2. Filter by Category
      let matchesFilter = true;
      if (activeFilter !== 'All') {
          if (activeFilter === 'Social') matchesFilter = t.type === TaskType.SOCIAL_SHARE;
          else if (activeFilter === 'WhatsApp') matchesFilter = t.type === TaskType.WHATSAPP;
          else if (activeFilter === 'Search') matchesFilter = t.type === TaskType.SEARCH;
          else if (activeFilter === 'Field') matchesFilter = t.type === TaskType.FIELD_WORK;
          else if (activeFilter === 'App') matchesFilter = t.type === TaskType.APP_TEST;
      }

      // 3. Filter by Search Query
      const query = searchQuery.toLowerCase();
      const matchesSearch = t.title.toLowerCase().includes(query) || t.description.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
  });

  const getTagColor = (tag: string) => {
    if (tag.includes('Hot')) return 'bg-red-500 text-white border-red-700 animate-pulse';
    if (tag.includes('High')) return 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/40 dark:text-green-300 dark:border-green-700';
    if (tag.includes('WhatsApp')) return 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700';
    if (tag.includes('Field')) return 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-700';
    if (tag.includes('User')) return 'bg-purple-100 text-purple-700 border-purple-300 dark:bg-purple-900/40 dark:text-purple-300 dark:border-purple-700';
    return 'bg-gray-100 text-gray-700 border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600';
  };

  const getIcon = (type: TaskType) => {
    switch (type) {
        case TaskType.WHATSAPP: return '📱';
        case TaskType.SOCIAL_SHARE: return '❤️';
        case TaskType.SEARCH: return '🔎';
        case TaskType.FIELD_WORK: return '📍';
        case TaskType.APP_TEST: return '📲';
        case TaskType.AI_CHALLENGE: return '🤖';
        case TaskType.SURVEY: return '📝';
        default: return '⚡';
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      
      {/* Interactive Banner - Auto-scrolls but allows manual scroll */}
      <div 
        ref={bannerRef}
        className="relative overflow-x-auto w-full bg-transparent -mx-4 sm:mx-0 sm:rounded-none border-b-2 sm:border-b-0 border-black/5 scrollbar-hide flex gap-3 py-2 px-4 cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsBannerPaused(true)}
        onMouseLeave={() => setIsBannerPaused(false)}
        onTouchStart={() => setIsBannerPaused(true)}
        onTouchEnd={() => setIsBannerPaused(false)}
      >
        {BANNERS.map((banner, i) => (
            <div key={`${banner.id}-${i}`} className={`shrink-0 w-72 ${banner.color} ${banner.text} p-4 border-2 border-black dark:border-white shadow-neo flex items-center justify-between transition-transform hover:scale-[1.02]`}>
                <div>
                    <h3 className="font-black text-sm uppercase leading-tight">{banner.title}</h3>
                    <p className="text-xs font-bold opacity-90">{banner.subtitle}</p>
                </div>
                <div className="w-8 h-8 opacity-90">
                    {banner.icon}
                </div>
            </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h2 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter text-black dark:text-white leading-none">
             {getGreeting()}, <span className="text-primary">{user.name.split(' ')[0]}</span>
           </h2>
           <p className="text-sm text-gray-500 dark:text-gray-400 font-bold">Time to stack some points!</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full sm:w-64 group">
             <input 
                type="text" 
                placeholder="Search tasks..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-3 text-sm border-2 border-black dark:border-primary bg-white dark:bg-dark-card text-black dark:text-white focus:outline-none focus:shadow-neo transition-all placeholder-gray-400 font-bold" 
             />
             <span className="absolute left-3 top-3 text-gray-400 group-focus-within:text-primary transition-colors w-4 h-4">
                {Icons.Search}
             </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto pb-2 gap-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        {FILTERS.map(filter => (
            <button 
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 font-black text-xs sm:text-sm border-2 whitespace-nowrap transition-all ${
                    activeFilter === filter 
                    ? 'bg-black text-white border-black dark:bg-primary dark:text-white dark:border-primary shadow-neo' 
                    : 'bg-white text-gray-600 border-gray-200 dark:bg-dark-card dark:text-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-primary'
                }`}
            >
                {filter}
            </button>
        ))}
      </div>

      <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredTasks.map(task => {
            const progress = (task.maxParticipants && task.currentParticipants) ? (task.currentParticipants / task.maxParticipants) * 100 : 0;
            
            return (
              <Card key={task.id} className={`flex flex-col h-full transition-all duration-200 hover:-translate-y-1 hover:shadow-neo-hover ${task.status === TaskStatus.COMPLETED ? 'opacity-70' : ''}`} noPadding>
                
                <div className="p-2.5 flex-1 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-start mb-2 gap-2">
                        <div className="flex gap-2 items-start flex-1 min-w-0">
                            <div className="w-8 h-8 shrink-0 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center text-lg rounded-none">
                                {getIcon(task.type)}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                                <h3 className="text-xs sm:text-sm font-black leading-tight truncate pr-1 text-black dark:text-white">{task.title}</h3>
                                <div className="flex items-center gap-1.5 mt-0.5 text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                                    <span className="truncate max-w-[60px]">{task.location || 'Remote'}</span>
                                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                    <span className="text-orange-500 whitespace-nowrap">{task.expiresIn}</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="shrink-0">
                            <span className="inline-block font-black text-[10px] sm:text-xs bg-primary text-white px-1.5 py-0.5 shadow-sm">
                                +{task.reward}
                            </span>
                        </div>
                    </div>

                    <p className="text-[10px] sm:text-xs text-gray-600 dark:text-gray-300 mb-2 line-clamp-1 leading-relaxed font-medium">
                        {task.description}
                    </p>
                    
                    {/* Posted By Attribution */}
                    {task.postedBy && (
                        <div className="mb-2 flex items-center gap-1.5 bg-gray-50 dark:bg-gray-800/50 p-1 rounded-sm border border-gray-100 dark:border-gray-700 w-fit">
                            <div className="w-4 h-4 rounded-full bg-gray-300 overflow-hidden border border-black dark:border-gray-500">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${task.postedBy.avatar}`} alt="avatar" />
                            </div>
                            <span className="text-[9px] font-bold text-gray-500 dark:text-gray-400">
                                Posted by <span className="text-black dark:text-white">{task.postedBy.name}</span>
                            </span>
                            {task.postedBy.isVerified && (
                                <span className="text-[8px] text-blue-500" title="Verified">✓</span>
                            )}
                        </div>
                    )}

                    {/* Participant Limit Progress */}
                    {(task.maxParticipants) && (
                        <div className="mt-auto mb-2">
                            <div className="flex justify-between text-[9px] font-black uppercase mb-0.5 text-gray-500">
                                <span>Slots</span>
                                <span className="text-primary">
                                    {`${task.currentParticipants}/${task.maxParticipants}`}
                                </span>
                            </div>
                            <div className="w-full h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-primary transition-all duration-500"
                                    style={{width: `${progress}%`}}
                                ></div>
                            </div>
                        </div>
                    )}

                    <div className="flex flex-wrap gap-1 mt-1">
                        {task.tags.slice(0, 3).map(tag => (
                        <span key={tag} className={`${getTagColor(tag)} text-[9px] uppercase font-bold px-1 py-0 border`}>
                            {tag}
                        </span>
                        ))}
                    </div>
                </div>

                <button 
                    disabled={task.status === TaskStatus.COMPLETED} 
                    onClick={() => startTask(task)}
                    className={`w-full py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider border-t-2 border-black dark:border-primary transition-colors ${
                        task.status === TaskStatus.COMPLETED 
                        ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed' 
                        : 'bg-white dark:bg-dark-card hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-black dark:text-white'
                    }`}
                >
                    {task.status === TaskStatus.COMPLETED ? 'Completed' : 'Start Task →'}
                </button>
              </Card>
            )
        })}
      </div>
      
      {/* Infinite Scroll Sentinel */}
      <div ref={loadMoreRef} className="py-8 text-center text-gray-500 dark:text-gray-400 font-bold text-sm animate-pulse">
        {isLoadingMore ? 'Loading more tasks...' : 'Scroll for more'}
      </div>

      {/* Completion Modal */}
      {completingTask && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center sm:p-4 backdrop-blur-sm">
            <Card className="w-full sm:max-w-lg relative animate-slide-up sm:animate-bounce-in">
                <div className="flex justify-between items-center mb-4">
                     <h3 className="text-lg sm:text-xl font-black uppercase flex items-center gap-2 text-black dark:text-white">
                        <span>🚀</span> Submit Proof
                     </h3>
                     <button 
                        onClick={() => { setCompletingTask(null); setProofText(''); setProofFile(null); }}
                        className="w-8 h-8 bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                        ✕
                    </button>
                </div>
                
                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 sm:p-4 border border-orange-200 dark:border-orange-800 mb-4">
                    <p className="font-bold text-xs sm:text-sm text-secondary dark:text-orange-400 mb-1 uppercase tracking-wide">Instruction</p>
                    <p className="text-sm text-gray-800 dark:text-gray-200 leading-snug font-medium mb-3">{completingTask.description}</p>
                    
                    {/* Link Button inside Modal */}
                    {completingTask.url && (
                        <a 
                            href={completingTask.url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-secondary text-white px-4 py-2 font-black uppercase text-xs hover:bg-orange-600 transition-colors shadow-neo-sm border-2 border-black dark:border-white"
                        >
                            Open Task Link ↗
                        </a>
                    )}
                </div>
                
                <div className="mb-4">
                    <label className="block font-bold text-xs sm:text-sm mb-2 uppercase text-gray-500 dark:text-gray-400">Text Evidence</label>
                    <textarea 
                        className="w-full border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-dark-card p-3 sm:p-4 font-mono text-sm focus:outline-none focus:border-black dark:focus:border-primary focus:ring-0 transition-colors resize-none text-black dark:text-white placeholder-gray-400"
                        rows={2}
                        placeholder="Type verification details..."
                        value={proofText}
                        onChange={(e) => setProofText(e.target.value)}
                    />
                </div>

                <div className="mb-6">
                    <label className="block font-bold text-xs sm:text-sm mb-2 uppercase text-gray-500 dark:text-gray-400">Upload Screenshot (Optional)</label>
                    <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-700 p-4 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group">
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center gap-1">
                            <span className="text-2xl opacity-60">📸</span>
                            <span className="text-xs font-bold text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white">
                                {proofFile ? proofFile.name : 'Tap to upload image'}
                            </span>
                        </div>
                    </div>
                </div>
                
                <Button 
                    fullWidth 
                    onClick={handleCompleteTask} 
                    disabled={verifying || (!proofText && !proofFile)}
                >
                    {verifying ? 'Verifying...' : 'Submit Task'}
                </Button>
            </Card>
        </div>
      )}
    </div>
  );
};