import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { User } from '../types';

interface ContactGainProps {
    user: User;
}

type BatchStatus = 'OPEN' | 'FILLING' | 'FULL';
type UserBatchState = 'IDLE' | 'JOINED' | 'READY' | 'DOWNLOADED';

export const ContactGain: React.FC<ContactGainProps> = ({ user }) => {
    const [batchId, setBatchId] = useState(1042);
    const [participants, setParticipants] = useState(412);
    const [maxParticipants] = useState(500);
    const [userState, setUserState] = useState<UserBatchState>('IDLE');
    const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds

    // Simulation of batch filling up
    useEffect(() => {
        let interval: any;
        if (userState === 'JOINED' && participants < maxParticipants) {
            interval = setInterval(() => {
                setParticipants(prev => {
                    const next = prev + Math.floor(Math.random() * 5) + 1;
                    if (next >= maxParticipants) {
                        setUserState('READY');
                        return maxParticipants;
                    }
                    return next;
                });
            }, 800);
        }
        return () => clearInterval(interval);
    }, [userState, participants, maxParticipants]);

    const handleJoinBatch = () => {
        if (!user.phone) {
            alert("Please update your phone number in profile first!");
            return;
        }
        setUserState('JOINED');
        // Simulate adding user
        setParticipants(prev => prev + 1);
    };

    const handleDownload = () => {
        // Simulate VCF download
        const element = document.createElement("a");
        const file = new Blob(["BEGIN:VCARD\nVERSION:3.0\nN:StackUp;User 1;;;\nTEL;TYPE=CELL:08011111111\nEND:VCARD"], {type: 'text/vcard'});
        element.href = URL.createObjectURL(file);
        element.download = `StackUp_Batch_${batchId}.vcf`;
        document.body.appendChild(element); // Required for this to work in FireFox
        element.click();
        
        setUserState('DOWNLOADED');
    };

    const handleNextBatch = () => {
        setBatchId(prev => prev + 1);
        setParticipants(0); // New batch starts empty
        setUserState('IDLE');
    };

    const handleShare = () => {
        const text = `Join my Contact Gain list on StackUp! Get 500+ views daily. Link: https://stackup.app/ref/${user.id}`;
        if (navigator.share) {
            navigator.share({ title: 'StackUp Contact Gain', text, url: `https://stackup.app/ref/${user.id}` });
        } else {
            navigator.clipboard.writeText(text);
            alert('Referral link copied to clipboard!');
        }
    };

    const progressPercentage = (participants / maxParticipants) * 100;

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center">
                 <h2 className="text-4xl font-display font-black uppercase italic text-black dark:text-white mb-2">
                    <span className="text-secondary">Viral</span> Contact Engine
                 </h2>
                 <p className="text-gray-600 dark:text-gray-300 font-bold">
                     Join pools. Download VCF. Exploit your status views.
                 </p>
            </div>

            {/* Main Engine Card */}
            <Card className="relative overflow-hidden border-4 !shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="absolute top-0 right-0 bg-black text-white px-4 py-2 font-black text-xs uppercase z-10">
                    Batch #{batchId}
                </div>

                <div className="pt-8 pb-4 text-center">
                    <div className="text-6xl mb-4">🚀</div>
                    
                    {userState === 'IDLE' && (
                        <div className="animate-slide-up">
                            <h3 className="text-2xl font-black uppercase mb-2">Pool Open</h3>
                            <p className="text-sm font-bold text-gray-500 mb-6">Join {participants} others waiting for 500+ contacts.</p>
                            <Button size="lg" onClick={handleJoinBatch} className="animate-bounce">
                                Join Batch Now
                            </Button>
                        </div>
                    )}

                    {userState === 'JOINED' && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-black uppercase animate-pulse text-secondary">Filling Batch...</h3>
                            <div className="w-full max-w-sm mx-auto h-8 border-2 border-black bg-gray-200 relative">
                                <div 
                                    className="h-full bg-secondary transition-all duration-300"
                                    style={{ width: `${progressPercentage}%` }}
                                ></div>
                                <div className="absolute inset-0 flex items-center justify-center font-black text-xs mix-blend-difference text-white">
                                    {participants} / {maxParticipants}
                                </div>
                            </div>
                            <p className="text-xs font-bold text-gray-400">Please wait. Do not close this tab.</p>
                        </div>
                    )}

                    {userState === 'READY' && (
                        <div className="animate-slide-up bg-emerald-50 dark:bg-emerald-900/20 p-6 border-2 border-dashed border-emerald-500 mx-auto max-w-sm">
                            <div className="text-4xl mb-2">✅</div>
                            <h3 className="text-xl font-black uppercase mb-2 text-emerald-700 dark:text-emerald-400">Batch Full!</h3>
                            <p className="text-sm font-bold text-gray-600 dark:text-gray-300 mb-4">
                                Download the VCF file and import it to your contacts.
                            </p>
                            <Button fullWidth onClick={handleDownload}>
                                Download VCF ({maxParticipants})
                            </Button>
                        </div>
                    )}

                    {userState === 'DOWNLOADED' && (
                        <div className="animate-slide-up">
                            <h3 className="text-2xl font-black uppercase mb-2">Success!</h3>
                            <p className="text-sm font-bold text-gray-500 mb-6">
                                You have downloaded Batch #{batchId}. Ready for more?
                            </p>
                            <Button variant="outline" onClick={handleNextBatch}>
                                Join Next Batch (Reset)
                            </Button>
                        </div>
                    )}
                </div>
            </Card>

            {/* Referral Section */}
            <div className="grid md:grid-cols-2 gap-4">
                <Card className="bg-primary text-white border-black dark:border-white">
                    <h3 className="font-black uppercase text-xl italic mb-2">Fast Track ⚡</h3>
                    <p className="text-sm font-medium mb-4 opacity-90">
                        Skip the waiting queue by referring friends.
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="bg-black/20 p-2 rounded text-2xl font-black">{user.referrals}</div>
                        <div className="text-xs uppercase font-bold">Friends Referred</div>
                    </div>
                    <button 
                        onClick={handleShare}
                        className="w-full bg-white text-primary border-2 border-black font-black py-3 uppercase hover:bg-gray-100 transition-colors shadow-neo-sm"
                    >
                        Copy Referral Link
                    </button>
                </Card>

                <Card>
                    <h3 className="font-black uppercase text-xl mb-2">Instructions</h3>
                    <ul className="text-sm space-y-2 font-medium text-gray-600 dark:text-gray-300 list-disc pl-4">
                        <li>Click <b>Join Batch</b> to add your number.</li>
                        <li>Wait for the progress bar to hit 100%.</li>
                        <li>Download the <b>.VCF</b> file.</li>
                        <li>Open the file to save 500 contacts instantly.</li>
                        <li>Repeat to gain 1000s of views.</li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};