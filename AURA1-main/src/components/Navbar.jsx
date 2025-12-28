import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Solar System', path: '/#solar-system' },
        { name: 'Phenomena', path: '/phenomena' },
        { name: 'Exploration', path: '/exploration' },
        { name: 'Quiz', path: '/quiz' },
    ];

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 transition-all duration-300 ${scrolled ? 'pt-2' : 'pt-6'}`}
        >
            <div className={`
                backdrop-blur-xl bg-black/40 border border-white/20 
                rounded-full px-8 py-3 
                flex items-center justify-between 
                w-full max-w-5xl 
                shadow-[0_0_20px_rgba(0,0,0,0.5)] 
                transition-all duration-300
                ${scrolled ? 'py-2 bg-black/70' : 'py-4'}
            `}>

                {/* Logo */}
                <Link to="/" className="flex items-center gap-3 group">
                    <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                        className="relative w-10 h-10"
                    >
                        <img src="/logo4.png" alt="AURA1" className="w-full h-full object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                    </motion.div>
                    <span className="text-2xl font-bold font-orbitron tracking-[0.2em] text-white hidden sm:block group-hover:text-blue-400 transition-colors shadow">
                        AURA1
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-1">
                    {navLinks.map((link) => {
                        const isActive = location.pathname === link.path || (link.path.startsWith('/#') && location.pathname === '/');
                        return (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="relative px-5 py-2 group"
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 bg-white/10 rounded-full"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                                <span className={`
                                    relative z-10 font-orbitron text-sm font-bold tracking-widest uppercase transition-colors duration-300
                                    ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-white'}
                                `}>
                                    {link.name}
                                </span>
                                <span className="absolute bottom-1 left-1/2 w-0 h-[2px] bg-blue-500 group-hover:w-1/2 group-hover:-translate-x-1/2 transition-all duration-300 opacity-0 group-hover:opacity-100 rounded-full"></span>
                            </Link>
                        );
                    })}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -20 }}
                        className="absolute top-24 left-4 right-4 bg-gray-900/95 backdrop-blur-xl border border-white/20 rounded-2xl p-4 md:hidden shadow-2xl overflow-hidden"
                    >
                        <div className="flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="px-6 py-4 text-center text-white hover:bg-white/10 rounded-xl font-orbitron font-bold tracking-widest uppercase transition-colors border border-transparent hover:border-white/10"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
