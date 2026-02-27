import { Link, useLocation } from 'react-router-dom';
import { Aperture } from 'lucide-react';

export default function Header() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'text-cyan-400 font-bold' : 'text-gray-300 hover:text-white';

  return (
    <>
      <style>{`
        @keyframes slideDown {
          0% { transform: translateY(-100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-header {
          animation: slideDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        @keyframes shimmer {
          0% { box-shadow: 0 0 10px rgba(56, 189, 248, 0.2); }
          50% { box-shadow: 0 0 25px rgba(56, 189, 248, 0.6); }
          100% { box-shadow: 0 0 10px rgba(56, 189, 248, 0.2); }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }

        /* NEW: Traveling neon border animation */
        @keyframes borderTravel {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-border-travel {
          animation: borderTravel 3s linear infinite;
        }
      `}</style>

      {/* The Header Container */}
      <header className="animate-header sticky top-0 z-50 backdrop-blur-2xl bg-[#02040A]/90 shadow-[0_10px_30px_rgba(0,0,0,0.8)] relative overflow-hidden">
        
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative z-10">
          
          {/* Animated Logo with new Aperture Icon */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 rounded-xl bg-gradient-to-br from-blue-600/20 to-cyan-400/10 border border-cyan-500/30 animate-shimmer group-hover:rotate-90 transition-all duration-500">
              <Aperture className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-2xl font-black text-white tracking-tight">
              Restore.<span className="text-cyan-400">fy</span>
            </span>
          </Link>

          {/* Navigation Links centered and styled */}
          <div className="hidden md:flex items-center gap-10 bg-white/5 px-10 py-3 rounded-full border border-white/10 backdrop-blur-md shadow-inner">
            <Link to="/" className={`transition-all duration-300 tracking-wide ${isActive('/')}`}>About</Link>
            <Link to="/how-it-works" className={`transition-all duration-300 tracking-wide ${isActive('/how-it-works')}`}>How It Works</Link>
            <Link to="/workspace" className={`transition-all duration-300 tracking-wide ${isActive('/workspace')}`}>Workspace</Link>
          </div>
          
          {/* Empty div to balance out the flex-between layout since we removed the button */}
          <div className="w-[120px] hidden md:block"></div>
        </nav>

        {/* The Animated Glowing Bottom Border */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-white/5">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-border-travel" />
        </div>

      </header>
    </>
  );
}