import React from 'react';
import { Card } from '../components/Card';

interface Transaction {
    id: string;
    type: 'EARNING' | 'WITHDRAWAL' | 'REFERRAL' | 'BONUS';
    title: string;
    amount: number;
    date: string;
    status: 'SUCCESS' | 'PENDING' | 'FAILED';
}

const MOCK_TRANSACTIONS: Transaction[] = [
    { id: 'tx-1', type: 'WITHDRAWAL', title: 'Airtime Cashout - MTN', amount: -1000, date: 'Oct 25, 10:30 AM', status: 'SUCCESS' },
    { id: 'tx-2', type: 'EARNING', title: 'Task: Follow NaijaBrandChick', amount: 50, date: 'Oct 24, 2:30 PM', status: 'SUCCESS' },
    { id: 'tx-3', type: 'REFERRAL', title: 'Ref Bonus: User_9921', amount: 500, date: 'Oct 24, 1:00 PM', status: 'SUCCESS' },
    { id: 'tx-4', type: 'EARNING', title: 'Task: Join WhatsApp Group', amount: 100, date: 'Oct 22, 9:45 PM', status: 'SUCCESS' },
    { id: 'tx-5', type: 'BONUS', title: 'Welcome Bonus', amount: 500, date: 'Oct 20, 9:00 AM', status: 'SUCCESS' },
    { id: 'tx-6', type: 'WITHDRAWAL', title: 'Airtime Cashout - Glo', amount: -500, date: 'Oct 21, 4:00 PM', status: 'PENDING' },
];

export const History: React.FC = () => {
    // Calculate stats
    const totalEarned = MOCK_TRANSACTIONS.filter(t => t.amount > 0).reduce((acc, t) => acc + t.amount, 0);
    const totalWithdrawn = Math.abs(MOCK_TRANSACTIONS.filter(t => t.amount < 0).reduce((acc, t) => acc + t.amount, 0));

    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20">
             <div className="text-center sm:text-left">
                 <h2 className="text-3xl font-black uppercase italic text-black dark:text-white">Wallet History</h2>
                 <p className="text-sm font-bold text-gray-500 dark:text-gray-400">Track your earnings and withdrawals.</p>
             </div>

             {/* Summary Cards */}
             <div className="grid grid-cols-2 gap-4">
                 <Card className="bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200">
                     <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-1">Total Earned</div>
                     <div className="text-2xl font-black text-black dark:text-white">+{totalEarned.toLocaleString()}</div>
                 </Card>
                 <Card className="bg-orange-50 dark:bg-orange-900/10 border-orange-200">
                     <div className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase mb-1">Total Withdrawn</div>
                     <div className="text-2xl font-black text-black dark:text-white">-{totalWithdrawn.toLocaleString()}</div>
                 </Card>
             </div>

             <div className="space-y-3">
                 <h3 className="text-lg font-black uppercase italic mt-4 text-black dark:text-white">Recent Transactions</h3>
                 {MOCK_TRANSACTIONS.map((tx) => (
                     <Card key={tx.id} noPadding className="flex items-center justify-between p-4 transition-transform hover:scale-[1.01]">
                         <div className="flex items-center gap-4">
                             <div className={`w-10 h-10 flex items-center justify-center border-2 border-black dark:border-white text-lg ${
                                 tx.type === 'WITHDRAWAL' ? 'bg-orange-100 dark:bg-orange-900 text-orange-600' : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-600'
                             }`}>
                                 {tx.type === 'WITHDRAWAL' ? '↘️' : '↗️'}
                             </div>
                             <div>
                                 <div className="font-bold text-sm text-black dark:text-white">{tx.title}</div>
                                 <div className="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase">{tx.date} • <span className={tx.status === 'SUCCESS' ? 'text-green-600' : 'text-orange-500'}>{tx.status}</span></div>
                             </div>
                         </div>
                         <div className={`text-lg font-black ${tx.amount > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-orange-600 dark:text-orange-400'}`}>
                             {tx.amount > 0 ? '+' : ''}{tx.amount}
                         </div>
                     </Card>
                 ))}
             </div>
        </div>
    );
};