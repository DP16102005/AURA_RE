import React from 'react';
import { motion } from 'framer-motion';

const Phenomena = () => {
    const phenomenaList = [
        {
            title: "Black Holes",
            description: "A region of space where gravity is so strong that nothing can escape from it, not even light.",
            video: "/blackholl.mp4",
            wiki: "https://en.wikipedia.org/wiki/Black_hole"
        },
        {
            title: "Supernova",
            description: "The explosion of a star, releasing an immense amount of energy.",
            video: "/supernovae.mp4",
            wiki: "https://en.wikipedia.org/wiki/Supernova"
        },
        {
            title: "Neutron Stars",
            description: "The collapsed core of a massive star which is incredibly dense.",
            video: "/Neutron video.mp4",
            wiki: "https://en.wikipedia.org/wiki/Neutron_star"
        },
        {
            title: "Pulsars",
            description: "Highly magnetized rotating neutron stars that emit beams of electromagnetic radiation.",
            video: "/pulsar_visualization.mp4",
            wiki: "https://en.wikipedia.org/wiki/Pulsar"
        },
        {
            title: "Quasars",
            description: "Extremely bright and distant objects powered by black holes at the center of galaxies.",
            video: "/quasars.mp4",
            wiki: "https://en.wikipedia.org/wiki/Quasar"
        }
    ];

    return (
        <div className="bg-black min-h-screen text-white relative">
            {/* Background Video */}
            <div className="fixed inset-0 z-0 opacity-30">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/phenomena bg.mp4" type="video/mp4" />
                </video>
            </div>

            <div className="relative z-10 pt-24 px-4 pb-20 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-5xl md:text-6xl font-bold font-orbitron mb-4 text-white uppercase tracking-widest">
                        Cosmos Phenomena
                    </h1>
                    <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
                    <p className="text-gray-300 text-xl font-light max-w-3xl mx-auto">
                        Explore the most fascinating space phenomena that have captivated scientists and astronomers for decades.
                    </p>
                </motion.div>

                <div className="space-y-24">
                    {phenomenaList.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.8 }}
                            className="bg-black/50 backdrop-blur-md border border-white/10 p-8 rounded-none md:flex gap-12 items-center"
                        >
                            <div className="flex-1 mb-8 md:mb-0">
                                <h2 className="text-3xl font-bold font-orbitron mb-4 text-white">{item.title}</h2>
                                <p className="text-gray-300 text-lg mb-6 leading-relaxed">{item.description}</p>
                                <a
                                    href={item.wiki}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block text-white border-b border-white pb-1 hover:text-gray-300 hover:border-gray-300 transition-colors"
                                >
                                    Read more on Wikipedia
                                </a>
                            </div>
                            <div className="flex-1">
                                <div className="border border-white/20 p-2 bg-black/50 shadow-2xl">
                                    <video
                                        src={item.video}
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Phenomena;
