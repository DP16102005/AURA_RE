import React from 'react';

import Hero from '../components/Hero';
import PlanetCard from '../components/PlanetCard';
import APOD from '../components/APOD';
import { planets } from '../data/planets';
import { motion } from 'framer-motion';

import PeopleInSpace from '../components/PeopleInSpace';

const Home = () => {
    return (
        <div className="bg-black min-h-screen">
            <Hero />

            <section id="solar-system" className="py-24 px-4 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-orbitron font-bold mb-4 text-white uppercase tracking-widest"
                    >
                        The Solar System
                    </motion.h2>
                    <div className="w-24 h-1 bg-white mx-auto mb-6"></div>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Our solar system consists of the Sun and the celestial bodies that orbit it, including eight planets, moons, and other objects.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {planets.map((planet, index) => (
                        <motion.div
                            key={planet.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <PlanetCard planet={planet} />
                        </motion.div>
                    ))}
                </div>
            </section>

            <APOD />
            <PeopleInSpace />
        </div>
    );
};

export default Home;
