import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, Rocket } from 'lucide-react';

const PeopleInSpace = () => {
    const [people, setPeople] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPeople = async () => {
            try {
                // Use corsproxy.io to allow HTTPS (Vercel) to fetch from HTTP (Open Notify)
                const response = await fetch('https://corsproxy.io/?http://api.open-notify.org/astros.json');
                const data = await response.json();
                setPeople(data.people);
                setLoading(false);
            } catch (error) {
                console.error("Error fetching people in space:", error);
                // Fallback data if API fails
                setPeople([
                    { name: "Oleg Kononenko", craft: "ISS" },
                    { name: "Nikolai Chub", craft: "ISS" },
                    { name: "Tracy Caldwell Dyson", craft: "ISS" },
                    { name: "Matthew Dominick", craft: "ISS" },
                    { name: "Michael Barratt", craft: "ISS" },
                    { name: "Jeanette Epps", craft: "ISS" },
                    { name: "Alexander Grebenkin", craft: "ISS" }
                ]);
                setLoading(false);
            }
        };

        fetchPeople();
    }, []);

    if (loading) return null;

    return (
        <section className="py-24 px-4 max-w-7xl mx-auto">
            <div className="flex items-center justify-center mb-12">
                <Users className="text-blue-500 mr-4" size={40} />
                <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white uppercase tracking-widest">
                    Humans in Orbit
                </h2>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {/* Summary Card */}
                <div className="bg-blue-900/20 border border-blue-500/30 p-8 rounded-2xl flex flex-col items-center justify-center text-center">
                    <span className="text-7xl font-bold font-orbitron text-blue-400 mb-2">{people.length}</span>
                    <span className="text-gray-300 uppercase tracking-widest text-sm">People Currently in Space</span>
                </div>

                {/* Astronaut List */}
                {people.map((person, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-gray-900/50 border border-white/10 p-6 rounded-2xl hover:border-blue-500/50 transition-colors flex items-center space-x-4"
                    >
                        <div className="bg-white/5 p-3 rounded-full">
                            <Rocket className="text-gray-300" size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white font-orbitron">{person.name}</h3>
                            <p className="text-blue-400 text-sm uppercase tracking-wider">{person.craft}</p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default PeopleInSpace;
