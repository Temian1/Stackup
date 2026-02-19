import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { TaskType } from '../types';

export const CreateTask: React.FC = () => {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const [reward, setReward] = useState(100);
    const [type, setType] = useState<TaskType>(TaskType.SEARCH);
    const [url, setUrl] = useState('');
    const [maxParticipants, setMaxParticipants] = useState<number | ''>('');
    const [taskFile, setTaskFile] = useState<File | null>(null);
    const [isReviewing, setIsReviewing] = useState(false);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setTaskFile(e.target.files[0]);
        }
    };

    const handleInitialSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsReviewing(true);
    };

    const handleFinalSubmit = () => {
        alert('Task created successfully! It is pending admin approval.');
        // Reset
        setTitle('');
        setDesc('');
        setReward(100);
        setUrl('');
        setMaxParticipants('');
        setTaskFile(null);
        setType(TaskType.SEARCH);
        setIsReviewing(false);
    };

    if (isReviewing) {
        return (
            <div className="max-w-xl mx-auto">
                 <h2 className="text-3xl font-black uppercase italic mb-6">Confirm Details</h2>
                 <Card className="space-y-6">
                    <div className="bg-yellow-50 border-2 border-yellow-400 p-4 text-yellow-900 text-sm font-bold flex items-start gap-3">
                        <span className="text-xl">⚠️</span>
                        <p>Please review your task details carefully. Once posted, you cannot edit the instructions.</p>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Title</span>
                            <div className="text-xl font-black">{title}</div>
                        </div>
                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Type</span>
                            <div className="inline-block px-2 py-1 bg-gray-100 border border-gray-300 text-xs font-bold mt-1">{type}</div>
                        </div>

                        {url && (
                             <div>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Task Link</span>
                                <div className="text-sm font-bold text-blue-600 truncate underline">{url}</div>
                            </div>
                        )}
                         {maxParticipants && (
                             <div>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Participant Limit</span>
                                <div className="text-lg font-black">{maxParticipants} Users</div>
                            </div>
                        )}
                        {taskFile && (
                             <div>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Attachment</span>
                                <div className="text-sm font-bold flex items-center gap-2">
                                    <span>📎</span> {taskFile.name}
                                </div>
                            </div>
                        )}

                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Reward</span>
                            <div className="text-lg font-black text-primary">{reward} pts/user</div>
                        </div>
                        {maxParticipants && (
                             <div>
                                <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Budget</span>
                                <div className="text-lg font-black text-secondary">{(reward * Number(maxParticipants)).toLocaleString()} pts</div>
                            </div>
                        )}

                        <div>
                            <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">Instructions</span>
                            <div className="p-3 bg-gray-50 border border-gray-200 text-sm mt-1 whitespace-pre-wrap">{desc}</div>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4 border-t-2 border-gray-100">
                        <Button variant="outline" fullWidth onClick={() => setIsReviewing(false)}>
                            Edit
                        </Button>
                        <Button fullWidth onClick={handleFinalSubmit}>
                            Confirm & Post
                        </Button>
                    </div>
                 </Card>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-black uppercase italic mb-6 text-black dark:text-white">Create & Share Task</h2>
            <Card>
                <form onSubmit={handleInitialSubmit} className="space-y-6">
                    <div>
                        <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Task Title</label>
                        <input 
                            required
                            type="text" 
                            className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:shadow-neo transition-all bg-white dark:bg-dark-card dark:border-white text-black dark:text-white"
                            placeholder="e.g. Subscribe to YouTube Channel"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Task Type</label>
                            <select 
                                className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:shadow-neo bg-white dark:bg-dark-card dark:border-white text-black dark:text-white transition-all appearance-none"
                                value={type}
                                onChange={(e) => setType(e.target.value as TaskType)}
                            >
                                {Object.values(TaskType).map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>
                        </div>
                         <div>
                            <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Participant Limit</label>
                            <input 
                                type="number" 
                                min="1"
                                placeholder="Unlimited"
                                className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:shadow-neo transition-all bg-white dark:bg-dark-card dark:border-white text-black dark:text-white"
                                value={maxParticipants}
                                onChange={(e) => setMaxParticipants(e.target.value ? Number(e.target.value) : '')}
                            />
                        </div>
                    </div>

                     <div>
                        <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Task Link (Optional)</label>
                        <input 
                            type="url" 
                            className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:shadow-neo transition-all bg-white dark:bg-dark-card dark:border-white text-black dark:text-white"
                            placeholder="https://..."
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Description & Instructions</label>
                        <textarea 
                            required
                            rows={4}
                            className="w-full border-2 border-black p-3 font-medium focus:outline-none focus:shadow-neo transition-all bg-white dark:bg-dark-card dark:border-white text-black dark:text-white"
                            placeholder="Describe exactly what the user needs to do..."
                            value={desc}
                            onChange={(e) => setDesc(e.target.value)}
                        />
                    </div>

                    {/* File Upload */}
                    <div>
                        <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Attachment / Reference (Optional)</label>
                        <div className="relative border-2 border-dashed border-black dark:border-gray-500 p-6 text-center hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group cursor-pointer bg-white dark:bg-dark-card">
                            <input 
                                type="file" 
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="flex flex-col items-center gap-2 pointer-events-none">
                                <span className="text-3xl group-hover:scale-110 transition-transform">📎</span>
                                <span className="text-xs font-bold text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white">
                                    {taskFile ? taskFile.name : 'Click to upload document or image'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block font-bold text-sm mb-2 uppercase text-black dark:text-white">Reward (Points per user)</label>
                        <input 
                            type="number" 
                            min="10"
                            className="w-full border-2 border-black p-3 font-bold focus:outline-none focus:shadow-neo transition-all bg-white dark:bg-dark-card dark:border-white text-black dark:text-white"
                            value={reward}
                            onChange={(e) => setReward(Number(e.target.value))}
                        />
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-500 p-4 text-blue-900 dark:text-blue-200 text-sm font-bold flex gap-2">
                         <span>ℹ️</span>
                         <span>You need a minimum balance of 5000 pts to post tasks.</span>
                    </div>

                    <Button type="submit" fullWidth>Review Task</Button>
                </form>
            </Card>
        </div>
    )
}