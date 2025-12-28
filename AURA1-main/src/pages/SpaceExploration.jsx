import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, ExternalLink } from 'lucide-react';

const SpaceExploration = () => {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);

    const videos = [
        { img: "/thumbnail1.jpg", url: "https://youtu.be/5GeAORj0Nw0?si=ZJtUHtn9L7rCfxyn", title: "ISS Tour" },
        { img: "/thu2.jpg", url: "https://youtu.be/tBVUTFPate0?si=7OABruwOqZyp5OD7", title: "Life in Space" },
        { img: "/THU3.jpg", url: "https://youtu.be/X9vOoXU56KI?si=uvPKGX-p6H90FlQ6", title: "Mars Mission" },
        { img: "/THU4.jpg", url: "https://youtu.be/uCVt0kpefHM?si=P1AqioTQ4OEdV8Hf", title: "Future Exploration" },
    ];

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const response = await fetch('https://api.spaceflightnewsapi.net/v4/articles?limit=8');
                const data = await response.json();
                setNews(data.results);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching news:", error);
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    return (
        <div className="bg-black min-h-screen text-white pt-28 pb-20 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-bold font-orbitron mb-4 uppercase tracking-widest">
                        Space Exploration
                    </h1>
                    <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
                    <p className="text-gray-400 text-xl font-light max-w-3xl mx-auto">
                        Latest news from the frontier of space exploration and mission highlights.
                    </p>
                </motion.div>

                {/* News Section (Replaced Static Cards) */}
                <div className="mb-24">
                    <h2 className="text-3xl font-orbitron font-bold mb-10 border-l-4 border-blue-500 pl-4">Latest Headlines</h2>

                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-white"></div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {news.map((article, index) => (
                                <motion.div
                                    key={article.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="bg-gray-900 border border-gray-800 hover:border-blue-500/50 transition-colors duration-300 flex flex-col h-full rounded-xl overflow-hidden group"
                                >
                                    <div className="h-48 overflow-hidden relative">
                                        <img src={article.image_url} alt={article.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 text-xs rounded text-blue-300 font-bold border border-blue-500/30">
                                            {article.news_site}
                                        </div>
                                    </div>
                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-lg font-bold font-orbitron mb-3 text-white line-clamp-2 group-hover:text-blue-400 transition-colors">
                                            {article.title}
                                        </h3>
                                        <p className="text-gray-400 text-sm leading-relaxed mb-4 line-clamp-3 flex-grow">
                                            {article.summary}
                                        </p>
                                        <a
                                            href={article.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center text-blue-400 hover:text-white font-bold text-sm mt-auto"
                                        >
                                            Read Full Article <ExternalLink size={14} className="ml-1" />
                                        </a>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Videos Section */}
                <div>
                    <h2 className="text-3xl font-orbitron font-bold mb-10 border-l-4 border-purple-500 pl-4">Mission Archives</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {videos.map((video, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="relative group cursor-pointer border-2 border-transparent hover:border-purple-500/50 transition-all overflow-hidden rounded-xl"
                                onClick={() => window.open(video.url, '_blank')}
                            >
                                <img src={video.img} alt="Video Thumbnail" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-purple-500/20">
                                        <Play fill="white" className="text-white ml-2" size={32} />
                                    </div>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                                    <p className="text-white font-bold text-center">{video.title}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SpaceExploration;
