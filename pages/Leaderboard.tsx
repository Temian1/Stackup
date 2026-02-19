import React from 'react';
import { Card } from '../components/Card';

interface LeaderboardUser {
    rank: number;
    name: string;
    points: number;
    avatar: string;
    isCurrentUser?: boolean;
}

const MOCK_LEADERBOARD: LeaderboardUser[] = [
    { rank: 1, name: "Chinedu West", points: 15400, avatar: "Felix" },
    { rank: 2, name: "Sarah Doe", points: 12350, avatar: "Aneka" },
    { rank: 3, name: "Emmanuel K", points: 9800, avatar: "Zack" },
    { rank: 4, name: "Tunde Ednut", points: 8750, avatar: "Tunde" },
    { rank: 5, name: "Nkechi B", points: 8200, avatar: "Nkechi" },
    { rank: 6, name: "John Doe", points: 2450, avatar: "Felix", isCurrentUser: true },
    { rank: 7, name: "Musa Yar", points: 2100, avatar: "Musa" },
    { rank: 8, name: "Chioma J", points: 1900, avatar: "Chioma" },
];

export const Leaderboard: React.FC = () => {
    const topThree = MOCK_LEADERBOARD.slice(0, 3);
    const others = MOCK_LEADERBOARD.slice(3);

    const getRankStyle = (rank: number) => {
        if (rank === 1) return 'bg-primary text-white border-primary';
        if (rank === 2) return 'bg-secondary text-white border-secondary';
        if (rank === 3) return 'bg-gray-800 text-white border-gray-800';
        return 'bg-white dark:bg-dark-card border-black dark:border-white';
    };

    return (
        <div className="space-y-8 pb-20">
            <div className="text-center space-y-2">
                 <h2 className="text-3xl font-black uppercase italic text-black dark:text-white">Leaderboard</h2>
                 <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Top earners this week</p>
            </div>

            {/* Podium */}
            <div className="flex flex-col sm:flex-row items-end justify-center gap-4 min-h-[280px]">
                {/* 2nd Place */}
                <Card noPadding className="order-2 sm:order-1 w-full sm:w-1/3 h-56 relative flex flex-col items-center justify-end p-4 border-b-0 sm:border-b-2 bg-orange-50 dark:bg-orange-900/10 !border-secondary">
                    <div className="absolute -top-6 w-16 h-16 rounded-full border-4 border-secondary overflow-hidden bg-gray-200">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${topThree[1].avatar}`} alt="avatar" />
                    </div>
                    <div className="text-center mt-8">
                        <div className="text-2xl font-black text-secondary">#2</div>
                        <div className="font-bold text-black dark:text-white truncate">{topThree[1].name}</div>
                        <div className="text-sm font-bold opacity-60">{topThree[1].points.toLocaleString()} pts</div>
                    </div>
                    <div className="w-full h-2 bg-secondary mt-4"></div>
                </Card>

                {/* 1st Place */}
                <Card noPadding className="order-1 sm:order-2 w-full sm:w-1/3 h-64 relative flex flex-col items-center justify-end p-4 z-10 scale-105 shadow-neo-hover bg-emerald-50 dark:bg-emerald-900/10 !border-primary">
                    <div className="absolute -top-8 w-20 h-20 rounded-full border-4 border-primary overflow-hidden bg-gray-200">
                         <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${topThree[0].avatar}`} alt="avatar" />
                         <div className="absolute -top-3 -right-2 text-2xl">👑</div>
                    </div>
                    <div className="text-center mt-8">
                        <div className="text-3xl font-black text-primary">#1</div>
                        <div className="font-bold text-black dark:text-white text-lg truncate">{topThree[0].name}</div>
                        <div className="text-sm font-bold opacity-60">{topThree[0].points.toLocaleString()} pts</div>
                    </div>
                    <div className="w-full h-4 bg-primary mt-4"></div>
                </Card>

                {/* 3rd Place */}
                <Card noPadding className="order-3 w-full sm:w-1/3 h-48 relative flex flex-col items-center justify-end p-4 border-b-0 sm:border-b-2 bg-gray-50 dark:bg-gray-800 !border-gray-600">
                    <div className="absolute -top-6 w-14 h-14 rounded-full border-4 border-gray-600 overflow-hidden bg-gray-200">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${topThree[2].avatar}`} alt="avatar" />
                    </div>
                    <div className="text-center mt-8">
                        <div className="text-xl font-black text-gray-600 dark:text-gray-400">#3</div>
                        <div className="font-bold text-black dark:text-white truncate">{topThree[2].name}</div>
                        <div className="text-sm font-bold opacity-60">{topThree[2].points.toLocaleString()} pts</div>
                    </div>
                    <div className="w-full h-2 bg-gray-600 mt-4"></div>
                </Card>
            </div>

            {/* List */}
            <div className="space-y-3 max-w-2xl mx-auto">
                {others.map((user) => (
                    <div 
                        key={user.rank} 
                        className={`flex items-center p-3 border-2 border-black dark:border-gray-700 ${user.isCurrentUser ? 'bg-primary/10 border-primary dark:border-primary' : 'bg-white dark:bg-dark-card'}`}
                    >
                        <div className="w-8 font-black text-gray-400 italic">#{user.rank}</div>
                        <div className="w-10 h-10 bg-gray-200 border-2 border-black dark:border-gray-600 mr-3">
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.avatar}`} alt="avatar" />
                        </div>
                        <div className="flex-1">
                            <div className="font-bold text-sm text-black dark:text-white">
                                {user.name} 
                                {user.isCurrentUser && <span className="ml-2 text-[10px] bg-primary text-white px-1.5 py-0.5 rounded-none uppercase">You</span>}
                            </div>
                        </div>
                        <div className="font-black text-black dark:text-white">
                            {user.points.toLocaleString()} <span className="text-[10px] text-gray-500 font-bold uppercase">pts</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Current User Sticky Footer if not in top list (Mock logic) */}
            <div className="fixed bottom-0 lg:left-72 left-0 right-0 p-4 bg-white/90 dark:bg-dark/90 backdrop-blur-md border-t-2 border-black dark:border-white z-20">
                 <div className="max-w-2xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="font-black text-xl italic">#6</div>
                         <div className="w-10 h-10 border-2 border-black dark:border-white bg-primary">
                             <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Felix`} alt="avatar" />
                         </div>
                         <div>
                             <div className="font-black text-sm uppercase">Your Rank</div>
                             <div className="text-xs font-bold text-gray-500">Keep grinding!</div>
                         </div>
                    </div>
                    <div className="font-black text-xl">2,450 pts</div>
                 </div>
            </div>
        </div>
    );
};