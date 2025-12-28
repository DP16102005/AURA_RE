import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const APOD = () => {
    const [apodData, setApodData] = useState(null);
    const [loading, setLoading] = useState(true);

    const FALLBACK_DATA = {
        media_type: 'image',
        url: '/phenomena bg.mp4',
        title: 'Cosmic Wonder',
        explanation: 'A breathtaking view of the cosmos. (APOD currently unavailable)',
        date: new Date().toISOString().split('T')[0]
    };

    useEffect(() => {
        const fetchAPOD = async () => {
            try {
                // Using DEMO_KEY for free access (rate limited but sufficient for demo)
                const response = await fetch('https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY');

                if (!response.ok) {
                    throw new Error(`API Error: ${response.status}`);
                }

                const data = await response.json();
                setApodData(data);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching APOD:", error);
                // Fallback to a safe default if API fails (e.g., rate limit)
                setApodData({
                    url: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=2011&auto=format&fit=crop',
                    title: 'The Infinite Nebula (Offline Mode)',
                    explanation: 'NASA APOD service is currently unreachable (probably rate limited). Please enjoy this stunning view of a nebula in the meantime.',
                    date: 'Today',
                    media_type: 'image'
                });
                setLoading(false);
            }
        };

        fetchAPOD();
    }, []);

    if (loading) return (
        <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
    );

    return (
        <section className="py-24 px-4 max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 backdrop-blur-sm border border-white/20 rounded-3xl overflow-hidden shadow-2xl shadow-blue-900/10"
            >
                <div className="md:flex">
                    <div className="md:w-1/2 relative h-[500px]">
                        {apodData.media_type === 'video' ? (
                            <iframe
                                title="APOD Video"
                                src={apodData.url}
                                className="w-full h-full object-cover"
                                allowFullScreen
                            />
                        ) : (
                            <img
                                src={apodData.url}
                                alt={apodData.title}
                                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000"
                            />
                        )}
                        <div className="absolute top-4 left-4 bg-black/70 px-4 py-2 rounded-full border border-white/20">
                            <span className="text-blue-400 font-bold font-orbitron tracking-widest">ASTRONOMY PICTURE OF THE DAY</span>
                        </div>
                    </div>
                    <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
                        <h2 className="text-4xl font-bold font-orbitron mb-6 text-white leading-tight">
                            {apodData.title}
                        </h2>
                        <p className="text-gray-300 text-lg leading-relaxed mb-8 max-h-[300px] overflow-y-auto pr-4 scrollbar-thin">
                            {apodData.explanation}
                        </p>
                        <div className="text-sm text-gray-500 font-mono">
                            Date: {apodData.date} {apodData.copyright && `| © ${apodData.copyright}`}
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default APOD;
