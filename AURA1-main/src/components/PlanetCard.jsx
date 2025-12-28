import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PlanetCard = ({ planet }) => {
    const videoRef = useRef(null);

    const handleMouseEnter = () => {
        if (videoRef.current) {
            videoRef.current.play();
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    return (
        <motion.div
            className="group relative h-[400px] w-full overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 shadow-2xl"
            whileHover={{ scale: 1.02 }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Background Video (plays on hover) */}
            <div className="absolute inset-0 h-full w-full">
                <video
                    ref={videoRef}
                    muted
                    loop
                    playsInline
                    poster={planet.image} // Fallback if you have images
                    className="h-full w-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
                >
                    <source src={planet.video} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-3xl font-orbitron font-bold text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                    {planet.name}
                </h3>
                <p className="text-gray-300 mb-6 text-sm transform opacity-80 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
                    {planet.description}
                </p>

                <button className="flex items-center gap-2 text-blue-400 font-bold opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    Explore <ArrowRight size={16} />
                </button>
            </div>
        </motion.div>
    );
};

export default PlanetCard;
