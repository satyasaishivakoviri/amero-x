import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ActiveEventsWidget = () => {
    const [events, setEvents] = useState([]);
    const [timeNow, setTimeNow] = useState(Date.now());

    useEffect(() => {
        const fetchActive = async () => {
            try {
                const res = await axios.get('/api/events/active');
                setEvents(res.data.events || []);
            } catch (err) {
                console.error("Failed to load active events");
            }
        };
        fetchActive();

        const timer = setInterval(() => {
            setTimeNow(Date.now());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    if (events.length === 0) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
            {events.map((evt) => {
                const expiresAt = new Date(evt.endTime).getTime();
                const timeLeft = expiresAt - timeNow;
                
                if (timeLeft < 0) return null; // Expired

                const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24);
                const minutes = Math.floor((timeLeft / 1000 / 60) % 60);
                const seconds = Math.floor((timeLeft / 1000) % 60);

                return (
                    <div key={evt._id || evt.name} className="relative group overflow-hidden bg-gradient-to-br from-[#1a1c23] to-[#2a2d36] border border-blue-500/30 p-4 rounded-xl shadow-2xl shadow-blue-500/20 transform hover:scale-105 transition-all">
                        {/* Glowing backdrop effect */}
                        <div className="absolute inset-0 bg-blue-500/10 blur-xl group-hover:bg-blue-400/20 transition-all rounded-xl"></div>
                        
                        <div className="relative z-10 flex items-center justify-between gap-4">
                            <div>
                                <h4 className="font-bold text-white flex items-center gap-2">
                                    <span className="animate-pulse h-2 w-2 bg-green-500 rounded-full inline-block"></span>
                                    {evt.name}
                                </h4>
                                <p className="text-sm text-gray-300">{evt.description || `Earn ${evt.multiplier}x XP for your actions!`}</p>
                            </div>
                            
                            <div className="text-right">
                                <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 custom-glow">
                                    {evt.multiplier}x XP
                                </div>
                                <div className="text-xs font-mono text-gray-400 mt-1">
                                    Ends in: {String(hours).padStart(2,'0')}:{String(minutes).padStart(2,'0')}:{String(seconds).padStart(2,'0')}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            })}
            
            <style jsx>{`
                .custom-glow {
                    text-shadow: 0 0 10px rgba(234, 179, 8, 0.4);
                }
            `}</style>
        </div>
    );
};

export default ActiveEventsWidget;
