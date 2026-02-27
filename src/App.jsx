import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/pages/Header';
import Footer from './components/pages/Footer';
import Home from './components/pages/Home';
import HowItWorks from './components/pages/HowItWorks';
import Workspace from './components/pages/Workspace';

export default function App() {
  return (
    <BrowserRouter>
      {/* 1. THIS IS YOUR NEW NEON BACKGROUND */}
      <div className="neon-bg-wrapper">
        <div className="neon-blob blob-1"></div>
        <div className="neon-blob blob-2"></div>
        <div className="neon-blob blob-3"></div>
      </div>
      
      {/* 2. MAIN APP CONTENT (Notice there are NO background colors here) */}
      <div className="relative z-10 min-h-screen flex flex-col font-sans text-white">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/workspace" element={<Workspace />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}