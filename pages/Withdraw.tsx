import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { WithdrawProvider } from '../types';

interface WithdrawProps {
  balance: number;
  setBalance: React.Dispatch<React.SetStateAction<number>>;
}

const PROVIDERS: WithdrawProvider[] = [
  { id: 'mtn', name: 'MTN Airtime', logo: '🟡' },
  { id: 'airtel', name: 'Airtel Airtime', logo: '🔴' },
  { id: 'glo', name: 'Glo Airtime', logo: '🟢' },
  { id: '9mobile', name: '9mobile', logo: '🟢' },
];

export const Withdraw: React.FC<WithdrawProps> = ({ balance, setBalance }) => {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [amount, setAmount] = useState<number>(0);
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWithdraw = () => {
    if (amount > balance) {
      alert("Insufficient funds!");
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setBalance(prev => prev - amount);
      setLoading(false);
      alert(`Successfully withdrew ${amount} pts to ${phone}!`);
      setAmount(0);
      setPhone('');
      setSelectedProvider(null);
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-primary border-2 border-black dark:border-primary p-6 shadow-neo text-white flex justify-between items-center">
        <div>
          <div className="text-sm font-bold uppercase opacity-80">Available Balance</div>
          <div className="text-4xl font-black tracking-tighter">{balance.toLocaleString()} PTS</div>
        </div>
        <div className="text-4xl">💰</div>
      </div>

      <Card>
        <h2 className="text-2xl font-black uppercase italic mb-6 text-black dark:text-white">Cashout to Airtime</h2>
        
        <div className="mb-6">
          <label className="block font-bold text-sm mb-3 uppercase text-black dark:text-white">1. Select Network</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {PROVIDERS.map(p => (
              <button
                key={p.id}
                onClick={() => setSelectedProvider(p.id)}
                className={`border-2 p-3 flex flex-col items-center justify-center space-y-2 transition-all ${
                  selectedProvider === p.id 
                    ? 'border-black dark:border-white bg-orange-100 dark:bg-orange-900/30 shadow-neo text-black dark:text-white' 
                    : 'border-gray-300 dark:border-gray-700 hover:border-black dark:hover:border-primary text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'
                }`}
              >
                <span className="text-2xl">{p.logo}</span>
                <span className="font-bold text-xs">{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-6">
           <label className="block font-bold text-sm mb-3 uppercase text-black dark:text-white">2. Phone Number</label>
           <input 
             type="tel" 
             placeholder="08012345678"
             value={phone}
             onChange={(e) => setPhone(e.target.value)}
             className="w-full border-2 border-black dark:border-gray-600 bg-white dark:bg-dark-card text-black dark:text-white p-3 font-bold focus:outline-none focus:shadow-neo dark:focus:border-primary transition-all"
           />
        </div>

        <div className="mb-8">
           <label className="block font-bold text-sm mb-3 uppercase text-black dark:text-white">3. Amount (Points)</label>
           <div className="flex items-center space-x-4">
              <input 
                type="number" 
                placeholder="0"
                value={amount || ''}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full border-2 border-black dark:border-gray-600 bg-white dark:bg-dark-card text-black dark:text-white p-3 font-bold focus:outline-none focus:shadow-neo dark:focus:border-primary transition-all"
              />
              <div className="text-sm font-bold text-gray-500 dark:text-gray-400 whitespace-nowrap">
                = ₦ {(amount / 10).toFixed(2)}
              </div>
           </div>
           <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Conversion Rate: 10 pts = ₦1</p>
        </div>

        <Button 
          fullWidth 
          onClick={handleWithdraw} 
          disabled={!selectedProvider || !phone || !amount || loading}
        >
          {loading ? 'Processing...' : 'Confirm Withdrawal'}
        </Button>
      </Card>
    </div>
  );
};