import React from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { User } from '../types';

interface ReferralProps {
    user: User;
}

export const Referral: React.FC<ReferralProps> = ({ user }) => {
    const referralLink = `https://stackup.app/join?ref=${user.name.toLowerCase().replace(/\s/g, '')}${user.id.slice(-4)}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(referralLink);
        alert('Referral link copied!');
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'Join StackUp',
                    text: 'Earn money completing simple tasks on StackUp! Use my link:',
                    url: referralLink,
                });
            } catch (err) {
                console.error('Share failed', err);
            }
        } else {
            handleCopy();
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-12">
            <div className="text-center">
                 <h2 className="text-3xl sm:text-4xl font-display font-black uppercase italic text-black dark:text-white mb-2">
                    Refer & <span className="text-primary">Earn</span>
                 </h2>
                 <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 font-bold max-w-lg mx-auto">
                     Build your team. Earn 500 pts for every active user plus 10% of their lifetime earnings.
                 </p>
            </div>

            {/* Link Section - Responsive */}
            <Card className="border-4 !shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] bg-orange-50 dark:bg-orange-900/10 !border-secondary">
                 <div className="flex flex-col gap-4">
                    <div>
                        <h3 className="text-xl font-black uppercase mb-1">Your Unique Link</h3>
                        <p className="text-xs font-bold opacity-70">Share this link to track referrals automatically.</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1 min-w-0 bg-white dark:bg-dark-card border-2 border-black dark:border-white"> 
                             <input 
                                readOnly
                                value={referralLink}
                                className="w-full h-full p-3 font-mono text-sm font-bold bg-transparent outline-none text-ellipsis"
                                onClick={(e) => e.currentTarget.select()}
                             />
                        </div>
                         <div className="flex gap-2 shrink-0 h-12">
                             <Button onClick={handleCopy} size="md" className="h-full">Copy</Button>
                             <Button onClick={handleShare} variant="secondary" size="md" className="h-full">Share 🚀</Button>
                         </div>
                    </div>
                </div>
            </Card>

            {/* Earnings Breakdown Table */}
            <Card noPadding>
                <div className="p-4 border-b-2 border-black dark:border-white bg-gray-50 dark:bg-gray-800">
                    <h3 className="text-lg font-black uppercase">Earnings Breakdown</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs font-black uppercase bg-gray-100 dark:bg-dark-card border-b-2 border-black dark:border-gray-700 text-gray-500">
                            <tr>
                                <th className="px-4 py-3">Action</th>
                                <th className="px-4 py-3">Reward</th>
                                <th className="px-4 py-3">Condition</th>
                            </tr>
                        </thead>
                        <tbody className="font-bold">
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <td className="px-4 py-3">Sign Up</td>
                                <td className="px-4 py-3 text-primary">+500 pts</td>
                                <td className="px-4 py-3 text-gray-500">User verifies phone number</td>
                            </tr>
                            <tr className="border-b border-gray-200 dark:border-gray-700">
                                <td className="px-4 py-3">First Withdrawal</td>
                                <td className="px-4 py-3 text-secondary">+1,000 pts</td>
                                <td className="px-4 py-3 text-gray-500">User withdraws for the first time</td>
                            </tr>
                            <tr>
                                <td className="px-4 py-3">Task Completion</td>
                                <td className="px-4 py-3 text-blue-600 dark:text-blue-400">10% Commission</td>
                                <td className="px-4 py-3 text-gray-500">Lifetime on every task they do</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </Card>

            <div className="grid md:grid-cols-2 gap-4">
                <Card className="flex flex-col h-full">
                    <h3 className="text-lg font-black uppercase italic mb-3">Strategy Guide 📈</h3>
                    <div className="space-y-4 flex-1">
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded bg-black text-white flex items-center justify-center font-black text-xs shrink-0">1</div>
                            <div>
                                <h4 className="font-bold text-sm">WhatsApp Status</h4>
                                <p className="text-xs text-gray-500 font-medium">Post a screenshot of your withdrawal with your link attached.</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded bg-black text-white flex items-center justify-center font-black text-xs shrink-0">2</div>
                            <div>
                                <h4 className="font-bold text-sm">Facebook Groups</h4>
                                <p className="text-xs text-gray-500 font-medium">Join "Student Hustle" or "Make Money" groups and share your proof.</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="w-8 h-8 rounded bg-black text-white flex items-center justify-center font-black text-xs shrink-0">3</div>
                            <div>
                                <h4 className="font-bold text-sm">Direct Message</h4>
                                <p className="text-xs text-gray-500 font-medium">Send a personal message to 5 close friends inviting them.</p>
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="space-y-4">
                     <Card className="flex items-center gap-4 bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200">
                         <div className="w-10 h-10 bg-primary text-white flex items-center justify-center text-xl font-black border-2 border-black dark:border-white">
                             👥
                         </div>
                         <div>
                             <div className="text-xs font-bold text-gray-500 uppercase">Total Referrals</div>
                             <div className="text-2xl font-black text-black dark:text-white">{user.referrals}</div>
                         </div>
                     </Card>
                     <Card className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/10 border-blue-200">
                         <div className="w-10 h-10 bg-blue-500 text-white flex items-center justify-center text-xl font-black border-2 border-black dark:border-white">
                             💰
                         </div>
                         <div>
                             <div className="text-xs font-bold text-gray-500 uppercase">Total Earnings</div>
                             <div className="text-2xl font-black text-black dark:text-white">{(user.referrals * 500).toLocaleString()} pts</div>
                         </div>
                     </Card>
                </div>
            </div>

            <Card>
                <h3 className="text-lg font-black uppercase italic mb-4">Recent Activity</h3>
                <div className="space-y-3">
                    {user.referrals > 0 ? (
                        [...Array(Math.min(user.referrals, 5))].map((_, i) => (
                            <div key={i} className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-2 last:border-0 last:pb-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full border border-black overflow-hidden">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Ref${i}`} alt="avatar" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-xs">User_{Math.floor(Math.random() * 9999)}</div>
                                        <div className="text-[10px] text-gray-400 font-medium">Joined {i + 1} day ago</div>
                                    </div>
                                </div>
                                <span className="text-emerald-600 dark:text-emerald-400 font-black text-xs">+500 pts</span>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-6 text-gray-400 font-bold text-xs">
                            No referrals yet. Share your link to start earning!
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};