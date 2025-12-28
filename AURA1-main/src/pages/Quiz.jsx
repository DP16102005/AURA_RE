import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Clock, AlertTriangle, Zap, CheckCircle2, XCircle, BrainCircuit, Rocket, Shield } from 'lucide-react';

const Quiz = () => {
    // --- DATA ---
    const questions = [
        {
            question: "What is the closest planet to the Sun?",
            options: ["Mercury", "Venus", "Earth", "Mars"],
            answer: "Mercury",
            hint: "It's named after the swift messenger of the gods.",
            explanation: "Mercury orbits the Sun in just 88 days, making it the fastest planet. Its proximity leads to extreme temperature fluctuations."
        },
        {
            question: "What is the largest planet in our Solar System?",
            options: ["Jupiter", "Saturn", "Neptune", "Earth"],
            answer: "Jupiter",
            hint: "It has a Great Red Spot.",
            explanation: "Jupiter is a gas giant so massive that over 1,300 Earths could fit inside it. It acts as a cosmic shield, deflecting comets."
        },
        {
            question: "How long does it take for Earth to orbit the Sun?",
            options: ["24 hours", "365 days", "30 days", "12 months"],
            answer: "365 days",
            hint: "It defines the length of our year.",
            explanation: "Ideally 365.25 days, which is why we add a leap day every four years to keep our calendar in sync with the seasons."
        },
        {
            question: "What is our galaxy called?",
            options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
            answer: "Milky Way",
            hint: "It sounds like a candy bar.",
            explanation: "The Milky Way is a barred spiral galaxy containing an estimated 100-400 billion stars, including our Sun."
        },
        {
            question: "Which planet is famous for its extensive ring system?",
            options: ["Venus", "Saturn", "Neptune", "Mars"],
            answer: "Saturn",
            hint: "The sixth planet from the Sun.",
            explanation: "Saturn's rings are made almost entirely of water ice particles, ranging from dust grains to mountains."
        },
        {
            question: "What is a supernova?",
            options: ["A giant star explosion", "A type of comet", "A newly born star", "A black hole"],
            answer: "A giant star explosion",
            hint: "It happens at the end of a star's life.",
            explanation: "A supernova releases as much energy in a few seconds as the Sun will in its entire 10-billion-year lifetime."
        },
        {
            question: "What keeps planets in orbit?",
            options: ["Magnetism", "Gravity", "Inertia", "Magic"],
            answer: "Gravity",
            hint: "It's what keeps your feet on the ground.",
            explanation: "Gravity is the curvature of spacetime caused by mass. The Sun's massive gravity keeps all the planets tethered."
        },
        {
            question: "Closest star to Earth?",
            options: ["Proxima Centauri", "Sirius", "Alpha Centauri", "The Sun"],
            answer: "The Sun",
            hint: "You see it every day.",
            explanation: "The Sun is a star! It is about 93 million miles away. The NEXT closest star is Proxima Centauri."
        },
        {
            question: "Why is Mars red?",
            options: ["Iron oxide (Rust)", "Copper", "Red clay", "Volcanoes"],
            answer: "Iron oxide (Rust)",
            hint: "It's the same thing that happens to old metal.",
            explanation: "Regolith on Mars contains lots of iron. When exposed to oxygen, it rusts, turning the planet a dusty red."
        },
        {
            question: "Smallest planet in solar system?",
            options: ["Mercury", "Mars", "Earth", "Pluto"],
            answer: "Mercury",
            hint: "Pluto doesn't count anymore!",
            explanation: "Since Pluto's demotion in 2006, Mercury holds the title of the smallest true planet."
        },
    ];

    // --- STATE ---
    const [gameState, setGameState] = useState('BRIEFING'); // BRIEFING, PLAYING, DEBRIEF
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [streak, setStreak] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30); // Seconds per question
    const [lifelines, setLifelines] = useState({ fiftyFifty: true, hint: true });
    const [feedback, setFeedback] = useState(null); // { type: 'CORRECT' | 'WRONG', text: string }
    const [disabledOptions, setDisabledOptions] = useState([]);

    // --- LOGIC ---
    useEffect(() => {
        let timer;
        if (gameState === 'PLAYING' && !feedback && timeLeft > 0) {
            timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
        } else if (timeLeft === 0 && !feedback && gameState === 'PLAYING') {
            handleAnswer(null); // Time out
        }
        return () => clearInterval(timer);
    }, [timeLeft, gameState, feedback]);

    const handleStart = () => {
        setGameState('PLAYING');
        resetQuestion();
    };

    const resetQuestion = () => {
        setFeedback(null);
        setTimeLeft(30);
        setDisabledOptions([]);
    };

    const handleAnswer = (option) => {
        const correct = questions[currentQIndex].answer;
        const isCorrect = option === correct;

        if (isCorrect) {
            setScore(prev => prev + 100 + (streak * 10)); // Score + Streak bonus
            setStreak(prev => prev + 1);
            setFeedback({ type: 'CORRECT', text: 'Correct! Accessing Data Log...' });
        } else {
            setStreak(0);
            setFeedback({ type: 'WRONG', text: `Negative. Correct Vector: ${correct}` });
        }

        // Auto advance after reading
    };

    const nextQuestion = () => {
        if (currentQIndex < questions.length - 1) {
            setCurrentQIndex(prev => prev + 1);
            resetQuestion();
        } else {
            setGameState('DEBRIEF');
        }
    };

    // Lifelines
    const useFiftyFifty = () => {
        if (!lifelines.fiftyFifty) return;
        setLifelines({ ...lifelines, fiftyFifty: false });

        const currentQ = questions[currentQIndex];
        const correct = currentQ.answer;
        const wrongOptions = currentQ.options.filter(opt => opt !== correct);

        // Randomly pick 2 wrong options to disable
        const shuffledWrong = wrongOptions.sort(() => 0.5 - Math.random());
        setDisabledOptions(shuffledWrong.slice(0, 2));
    };

    const useHint = () => {
        if (!lifelines.hint) return;
        setLifelines({ ...lifelines, hint: false });
        alert(`COMM LINK: "${questions[currentQIndex].hint}"`);
    };

    // --- RANK CALC ---
    const getRank = () => {
        const percentage = (score / (questions.length * 100)) * 100;
        if (percentage >= 100) return { title: "Galactic Commander", color: "text-yellow-400", icon: <Rocket /> };
        if (percentage >= 80) return { title: "Flight Captain", color: "text-blue-400", icon: <Shield /> };
        if (percentage >= 60) return { title: "Star Pilot", color: "text-green-400", icon: <Zap /> };
        return { title: "Space Cadet", color: "text-gray-400", icon: <BrainCircuit /> };
    };

    // --- RENDER ---
    return (
        <div className="bg-black/80 min-h-screen text-white font-mono relative overflow-hidden">
            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,50,100,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,50,100,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

            {/* --- SCREEN: BRIEFING --- */}
            {gameState === 'BRIEFING' && (
                <div className="flex flex-col items-center justify-center min-h-screen p-4 text-center z-10 relative">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-900/90 border border-blue-500/50 p-8 md:p-12 rounded-2xl max-w-2xl shadow-[0_0_50px_rgba(59,130,246,0.2)]"
                    >
                        <BrainCircuit size={64} className="text-blue-500 mx-auto mb-6" />
                        <h1 className="text-4xl md:text-6xl font-bold font-orbitron mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                            FLIGHT ACADEMY
                        </h1>
                        <p className="text-gray-400 text-lg mb-8 font-light">
                            Welcome, Cadet. To earn your wings, you must pass the certification exam.
                            You will encounter navigational hazards and complex astronomical queries.
                        </p>

                        <div className="grid grid-cols-2 gap-4 mb-8 text-left">
                            <div className="bg-black/40 p-4 rounded border border-white/10">
                                <span className="text-blue-400 font-bold block mb-1">Pass Criteria</span>
                                <span className="text-sm text-gray-400">Answer accurately to rank up.</span>
                            </div>
                            <div className="bg-black/40 p-4 rounded border border-white/10">
                                <span className="text-yellow-400 font-bold block mb-1">Hazards</span>
                                <span className="text-sm text-gray-400">30s Time Limit per sector.</span>
                            </div>
                        </div>

                        <button
                            onClick={handleStart}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded-none clip-path-polygon-[10%_0,100%_0,100%_80%,90%_100%,0_100%,0_20%] transition-all transform hover:scale-105 uppercase tracking-widest border-2 border-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                        >
                            Initiate Launch
                        </button>
                    </motion.div>
                </div>
            )}

            {/* --- SCREEN: PLAYING --- */}
            {gameState === 'PLAYING' && (
                <div className="max-w-5xl mx-auto pt-28 pb-10 px-4 min-h-screen flex flex-col relative z-10">
                    {/* HUD Header */}
                    <div className="flex justify-between items-end mb-8 border-b-2 border-blue-900/50 pb-4">
                        <div className="flex flex-col">
                            <span className="text-blue-500 text-xs uppercase tracking-[0.2em] mb-1">Sector</span>
                            <span className="text-2xl font-orbitron">{currentQIndex + 1}<span className="text-gray-600 text-lg">/{questions.length}</span></span>
                        </div>
                        <div className="flex flex-col items-center">
                            <div className="text-yellow-400 font-mono text-3xl font-bold tabular-nums">
                                {timeLeft}s
                            </div>
                            <div className="w-full bg-gray-800 h-1 mt-2 rounded-full overflow-hidden">
                                <motion.div
                                    initial={{ width: '100%' }}
                                    animate={{ width: `${(timeLeft / 30) * 100}%` }}
                                    className="h-full bg-yellow-400"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-blue-500 text-xs uppercase tracking-[0.2em] mb-1">Score</span>
                            <span className="text-2xl font-orbitron tabular-nums">{score}</span>
                        </div>
                    </div>

                    {/* Main Interface */}
                    <div className="flex-1 flex flex-col md:flex-row gap-8">
                        {/* Question Panel */}
                        <div className="md:w-2/3">
                            <div className="mb-8">
                                <h2 className="text-2xl md:text-3xl font-bold leading-relaxed">
                                    {questions[currentQIndex].question}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {questions[currentQIndex].options.map((option, idx) => {
                                    const isDisabled = disabledOptions.includes(option);
                                    let statusClass = "border-white/10 hover:border-blue-500 hover:bg-blue-500/10";

                                    if (feedback) {
                                        if (option === questions[currentQIndex].answer) statusClass = "border-green-500 bg-green-500/20";
                                        else if (option === feedback.userAnswer) statusClass = "border-red-500 bg-red-500/20";
                                        else statusClass = "opacity-50 border-white/5";
                                    } else if (isDisabled) {
                                        statusClass = "opacity-30 cursor-not-allowed border-red-900 bg-red-900/10";
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => !feedback && !isDisabled && handleAnswer(option)}
                                            disabled={!!feedback || isDisabled}
                                            className={`w-full text-left p-6 rounded-lg border-2 transition-all duration-200 flex items-center justify-between group ${statusClass}`}
                                        >
                                            <span className="text-lg font-mono flex items-center">
                                                <span className="inline-block w-8 text-blue-500 opacity-50 mr-2">{String.fromCharCode(65 + idx)}</span>
                                                {option}
                                            </span>
                                            {isDisabled && <XCircle size={20} className="text-red-500" />}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Feedback Panel */}
                            <AnimatePresence>
                                {feedback && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        className={`mt-6 p-6 rounded-lg border-l-4 ${feedback.type === 'CORRECT' ? 'bg-green-900/20 border-green-500' : 'bg-red-900/20 border-red-500'}`}
                                    >
                                        <div className="flex items-center mb-2">
                                            {feedback.type === 'CORRECT' ? <CheckCircle2 className="text-green-400 mr-2" /> : <AlertTriangle className="text-red-400 mr-2" />}
                                            <span className={`font-bold uppercase tracking-widest ${feedback.type === 'CORRECT' ? 'text-green-400' : 'text-red-400'}`}>
                                                {feedback.text}
                                            </span>
                                        </div>
                                        <p className="text-gray-300 leading-relaxed border-t border-white/10 pt-2 mt-2">
                                            <span className="text-blue-400 font-bold text-xs uppercase block mb-1">Data Log Entry:</span>
                                            {questions[currentQIndex].explanation}
                                        </p>
                                        <button
                                            onClick={nextQuestion}
                                            className="mt-4 bg-white/10 hover:bg-white/20 text-white px-6 py-2 rounded uppercase text-sm font-bold tracking-widest transition-colors w-full"
                                        >
                                            {currentQIndex < questions.length - 1 ? "Next Sector ->" : "Finish Exam"}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Systems Panel (Sidebar) */}
                        <div className="md:w-1/3 space-y-4">
                            {/* Lifelines */}
                            <div className="bg-gray-900/50 p-6 rounded-lg border border-white/10">
                                <h3 className="text-xs uppercase text-gray-500 tracking-[0.2em] mb-4">Support Systems</h3>
                                <div className="grid grid-cols-2 gap-3">
                                    <button
                                        onClick={useFiftyFifty}
                                        disabled={!lifelines.fiftyFifty || !!feedback}
                                        className={`p-3 border rounded flex flex-col items-center justify-center transition-all ${!lifelines.fiftyFifty ? 'border-gray-800 text-gray-700' : 'border-blue-500/50 hover:bg-blue-500/20 text-blue-400'}`}
                                    >
                                        <span className="text-xl font-bold">50/50</span>
                                        <span className="text-[10px] uppercase mt-1">Filter</span>
                                    </button>
                                    <button
                                        onClick={useHint}
                                        disabled={!lifelines.hint || !!feedback}
                                        className={`p-3 border rounded flex flex-col items-center justify-center transition-all ${!lifelines.hint ? 'border-gray-800 text-gray-700' : 'border-purple-500/50 hover:bg-purple-500/20 text-purple-400'}`}
                                    >
                                        <BrainCircuit size={20} />
                                        <span className="text-[10px] uppercase mt-1">Uplink</span>
                                    </button>
                                </div>
                            </div>

                            {/* Streak */}
                            <div className="bg-gray-900/50 p-6 rounded-lg border border-white/10">
                                <h3 className="text-xs uppercase text-gray-500 tracking-[0.2em] mb-2">Combo Multiplier</h3>
                                <div className="flex items-end gap-1 h-12">
                                    {[...Array(5)].map((_, i) => (
                                        <div
                                            key={i}
                                            className={`flex-1 rounded-sm transition-all duration-300 ${i < streak ? 'bg-yellow-400 shadow-[0_0_10px_#facc15]' : 'bg-gray-800'}`}
                                            style={{ height: `${(i + 1) * 20}%` }}
                                        />
                                    ))}
                                </div>
                                <div className="text-right text-yellow-500 font-bold mt-2">x{1 + (streak * 0.1)} BONUS</div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* --- SCREEN: DEBRIEF (RESULTS) --- */}
            {gameState === 'DEBRIEF' && (
                <div className="flex flex-col items-center justify-center min-h-screen p-4 z-10 relative">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-gray-900/95 backdrop-blur-xl border border-white/20 p-8 md:p-16 rounded-2xl max-w-3xl w-full relative overflow-hidden"
                    >
                        {/* Background Rank Icon */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
                            {React.cloneElement(getRank().icon, { size: 400 })}
                        </div>

                        <div className="relative z-10 text-center">
                            <h2 className="text-xl uppercase tracking-[0.3em] text-gray-400 mb-2">Certification Complete</h2>
                            <h1 className={`text-5xl md:text-7xl font-bold font-orbitron mb-8 ${getRank().color} drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]`}>
                                {getRank().title}
                            </h1>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                                <div className="bg-black/40 p-4 rounded border border-white/10">
                                    <span className="text-gray-500 text-xs block uppercase mb-1">Final Score</span>
                                    <span className="text-3xl font-mono font-bold text-white">{score}</span>
                                </div>
                                <div className="bg-black/40 p-4 rounded border border-white/10">
                                    <span className="text-gray-500 text-xs block uppercase mb-1">Accuracy</span>
                                    <span className="text-3xl font-mono font-bold text-blue-400">{Math.round((score / (questions.length * 100)) * 100)}%</span>
                                </div>
                                <div className="bg-black/40 p-4 rounded border border-white/10">
                                    <span className="text-gray-500 text-xs block uppercase mb-1">Rank</span>
                                    <span className="text-3xl font-mono font-bold text-yellow-400">A</span>
                                </div>
                                <div className="bg-black/40 p-4 rounded border border-white/10">
                                    <span className="text-gray-500 text-xs block uppercase mb-1">Status</span>
                                    <span className="text-xl font-mono font-bold text-green-400 mt-1">CERTIFIED</span>
                                </div>
                            </div>

                            <button
                                onClick={handleStart}
                                className="bg-white text-black font-bold py-4 px-12 rounded-full hover:bg-gray-200 transition-colors uppercase tracking-widest shadow-lg shadow-white/20"
                            >
                                Re-Take Exam
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Quiz;
