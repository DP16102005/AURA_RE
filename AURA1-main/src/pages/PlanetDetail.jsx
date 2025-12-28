import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { planets } from '../data/planets';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

const PlanetDetail = () => {
    const { id } = useParams();
    const planet = planets.find(p => p.id === id);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!planet) {
        return <div className="text-white text-center pt-20">Planet not found</div>;
    }

    return (
        <div className="relative min-h-screen bg-black text-white overflow-hidden">
            {/* Background Video */}
            <div className="fixed inset-0 z-0">
                <video
                    autoPlay
                    loop
                    muted
                    className="w-full h-full object-cover opacity-50"
                >
                    <source src={planet.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black/90" />
            </div>

            <div className="relative z-10 container mx-auto px-4 pt-24 pb-12">
                <Link to="/" className="inline-flex items-center text-blue-400 hover:text-blue-300 mb-8 transition-colors">
                    <ArrowLeft className="mr-2" /> Back to Solar System
                </Link>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl mx-auto bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/10"
                >
                    <h1 className="text-6xl md:text-8xl font-orbitron font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                        {planet.name}
                    </h1>

                    <div className="prose prose-invert max-w-none">
                        <p className="text-2xl text-gray-200 mb-8 leading-relaxed font-light">
                            {planet.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 bg-white/5 p-6 rounded-2xl">
                            <div>
                                <h3 className="text-xl font-bold mb-2 text-blue-400">Details</h3>
                                <p className="text-gray-300">{planet.details}</p>
                            </div>
                            {/* Add more stats here if available later */}
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default PlanetDetail;
