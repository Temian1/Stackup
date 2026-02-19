import React, { useState } from 'react';
import { Card } from '../components/Card';
import { TaskStatus } from '../types';

export const Profile: React.FC = () => {
    const [activeTab, setActiveTab] = useState<TaskStatus | 'ALL'>('ALL');

    // Mock History Data
    const history = [
        { id: 1, title: 'Follow NaijaBrandChick', status: TaskStatus.COMPLETED, date: '2 mins ago', reward: 50 },
        { id: 2, title: 'Test OPay App', status: TaskStatus.PENDING, date: '1 hour ago', reward: 500 },
        { id: 3, title: 'Bad Review submission', status: TaskStatus.REJECTED, date: 'Yesterday', reward: 0 },
        { id: 4, title: 'Join WhatsApp Group', status: TaskStatus.COMPLETED, date: '2 days ago', reward: 100 },
    ];

    const filteredHistory = activeTab === 'ALL' 
        ? history 
        : history.filter(h => h.status === activeTab);

    const getStatusColor = (status: TaskStatus) => {
        switch(status) {
            case TaskStatus.COMPLETED: return 'bg-emerald-100 text-emerald-700 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700';
            case TaskStatus.PENDING: return 'bg-orange-100 text-orange-700 border-orange-300 dark:bg-orange-900/40 dark:text-orange-300 dark:border-orange-700';
            case TaskStatus.REJECTED: return 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/40 dark:text-red-300 dark:border-red-700';
            default: return 'bg-gray-100 dark:bg-gray-800';
        }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            
            {/* Compact ID Card Style Profile */}
            <div className="bg-white dark:bg-dark-card border-2 border-black dark:border-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 flex flex-col sm:flex-row items-center sm:items-stretch gap-4">
                 {/* Left: Avatar */}
                 <div className="shrink-0">
                     <div className="w-20 h-20 bg-primary/20 border-2 border-black dark:border-white overflow-hidden">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Profile" className="w-full h-full object-cover" />
                     </div>
                 </div>

                 {/* Middle: Info */}
                 <div className="flex-1 text-center sm:text-left flex flex-col justify-center">
                     <h2 className="text-xl font-black uppercase leading-none text-black dark:text-white">John Doe</h2>
                     <p className="text-gray-500 dark:text-gray-400 font-bold text-sm mb-2">@johndoe_stackup</p>
                     
                     <div className="flex items-center justify-center sm:justify-start gap-2">
                         <span className="bg-black text-white dark:bg-white dark:text-black text-[10px] font-black uppercase px-2 py-0.5">Level 3</span>
                         <span className="bg-emerald-100 text-emerald-700 border border-emerald-300 text-[10px] font-black uppercase px-2 py-0.5">Verified</span>
                     </div>
                 </div>

                 {/* Right: Stats Mini-Grid */}
                 <div className="flex sm:flex-col gap-2 shrink-0 border-t-2 sm:border-t-0 sm:border-l-2 border-gray-200 dark:border-gray-700 pt-3 sm:pt-0 sm:pl-4 w-full sm:w-auto">
                     <div className="flex-1 text-center sm:text-right">
                         <div className="text-[10px] uppercase font-bold text-gray-400">Tasks</div>
                         <div className="text-lg font-black leading-none">42</div>
                     </div>
                     <div className="flex-1 text-center sm:text-right">
                         <div className="text-[10px] uppercase font-bold text-gray-400">Earned</div>
                         <div className="text-lg font-black text-primary leading-none">2.4k</div>
                     </div>
                 </div>
            </div>

            <div>
                <h3 className="text-xl font-black uppercase italic mb-4 text-black dark:text-white">Task History</h3>
                
                <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
                    {['ALL', TaskStatus.COMPLETED, TaskStatus.PENDING, TaskStatus.REJECTED].map(tab => (
                        <button 
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`px-4 py-2 font-black text-xs uppercase border-2 transition-all whitespace-nowrap ${
                                activeTab === tab 
                                ? 'bg-black text-white border-black dark:bg-primary dark:text-white dark:border-primary shadow-neo' 
                                : 'bg-white text-gray-500 border-transparent dark:bg-dark-card dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                    {filteredHistory.map((item) => (
                        <Card key={item.id} noPadding className="flex items-center justify-between p-4">
                            <div>
                                <h4 className="font-bold text-sm mb-1 text-black dark:text-white">{item.title}</h4>
                                <div className="text-xs text-gray-400 font-medium">{item.date}</div>
                            </div>
                            <div className="text-right">
                                <span className={`inline-block px-2 py-1 border text-[10px] font-black uppercase mb-1 ${getStatusColor(item.status)}`}>
                                    {item.status}
                                </span>
                                <div className="text-sm font-bold text-black dark:text-white">
                                    {item.status === TaskStatus.REJECTED ? '0' : `+${item.reward}`} pts
                                </div>
                            </div>
                        </Card>
                    ))}
                    {filteredHistory.length === 0 && (
                        <div className="text-center py-8 text-gray-400 font-bold text-sm">
                            No tasks found in this category.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};