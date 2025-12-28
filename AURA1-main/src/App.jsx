import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PlanetDetail from './pages/PlanetDetail';
import Phenomena from './pages/Phenomena';
import SpaceExploration from './pages/SpaceExploration';
import Quiz from './pages/Quiz';
import Footer from './components/Footer';
import Starfield from './components/Starfield';

function App() {
    return (
        <Router>
            <div className="bg-black min-h-screen text-white font-sans selection:bg-blue-500 selection:text-white">
                <Starfield />
                <Navbar />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/planet/:id" element={<PlanetDetail />} />
                    <Route path="/phenomena" element={<Phenomena />} />
                    <Route path="/exploration" element={<SpaceExploration />} />
                    <Route path="/quiz" element={<Quiz />} />
                </Routes>
                <Footer />
            </div>
        </Router>
    );
}

export default App;
