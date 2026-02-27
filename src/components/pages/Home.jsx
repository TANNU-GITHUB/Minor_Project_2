import { Link } from 'react-router-dom';
import { Aperture, ArrowRight } from 'lucide-react';

export default function Home() {
  const DEMO_IMAGE = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop";

  return (
    /* CHANGED: Removed bg-[#02040A] and added bg-transparent so the global waves show through! */
    <div className="relative w-full h-[calc(100vh-80px)] overflow-hidden flex items-center bg-transparent font-sans z-10">
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;700;900&display=swap');
        div { font-family: 'Outfit', sans-serif; }
        
        @keyframes neonGlow {
          0% { background-position: 0% 50%; text-shadow: 0 0 20px rgba(56, 189, 248, 0.5); }
          50% { background-position: 100% 50%; text-shadow: 0 0 40px rgba(168, 85, 247, 0.8), 0 0 80px rgba(56, 189, 248, 0.4); }
          100% { background-position: 0% 50%; text-shadow: 0 0 20px rgba(56, 189, 248, 0.5); }
        }
        .animate-neon {
          background: linear-gradient(270deg, #38bdf8, #a855f7, #38bdf8);
          background-size: 200% auto;
          color: transparent;
          -webkit-background-clip: text;
          background-clip: text;
          animation: neonGlow 3s ease-in-out infinite;
        }

        @keyframes scanWipe {
          0% { clip-path: inset(0 100% 0 0); }
          50% { clip-path: inset(0 0 0 0); }
          100% { clip-path: inset(0 100% 0 0); }
        }
        .animate-scanner {
          animation: scanWipe 4s ease-in-out infinite;
        }

        @keyframes float3D {
          0% { transform: perspective(1000px) rotateY(-15deg) rotateX(10deg) translateY(0px) translateZ(40px); box-shadow: -20px 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(56, 189, 248, 0.2); }
          50% { transform: perspective(1000px) rotateY(10deg) rotateX(-5deg) translateY(-25px) translateZ(80px); box-shadow: -10px 40px 80px rgba(0,0,0,0.9), 0 0 60px rgba(168, 85, 247, 0.3); }
          100% { transform: perspective(1000px) rotateY(-15deg) rotateX(10deg) translateY(0px) translateZ(40px); box-shadow: -20px 30px 60px rgba(0,0,0,0.8), 0 0 40px rgba(56, 189, 248, 0.2); }
        }
        .animate-float-3d {
          animation: float3D 6s ease-in-out infinite;
          transform-style: preserve-3d;
        }

        @keyframes panGrid {
          from { background-position: 0 0; }
          to { background-position: 60px 60px; }
        }
        .animate-bg-grid {
          animation: panGrid 4s linear infinite;
        }
      `}</style>

      {/* CHANGED: Kept the moving grid, but deleted the solid local spotlights that were blocking the global neon waves */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:30px_30px] animate-bg-grid opacity-30 pointer-events-none" />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        <div className="space-y-8">
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.1] tracking-tight drop-shadow-2xl">
            Neural Face <br />
            <span className="animate-neon inline-block pb-2">
              Restoration
            </span>
          </h1>
          
          <p className="text-gray-300 text-xl max-w-lg font-light leading-relaxed">
            Upload severely degraded, blurry, or low-resolution images. Our deep learning models reconstruct facial details to output high-definition results instantly.
          </p>

          <div className="flex flex-wrap gap-5 pt-4">
            {/* CHANGED: Updated button gradient to match the neon cyan/magenta aesthetic */}
            <Link to="/workspace" className="group relative px-8 py-4 bg-gradient-to-r from-[#00f0ff] to-[#a855f7] rounded-xl font-bold text-white text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)] overflow-hidden flex items-center gap-2">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative flex items-center gap-2">
                Launch Workspace <Aperture className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
              </span>
            </Link>
            
            <Link to="/how-it-works" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2 backdrop-blur-md">
              Read Manual <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* CONTINUOUS 3D POP-OUT DEMO */}
        <div className="relative flex justify-center items-center h-[550px]">
          {/* CHANGED: Swapped solid bg-[#02040A] for a glassy bg-black/40 with backdrop blur so waves glow behind the image */}
          <div className="relative w-full max-w-[400px] aspect-square rounded-full overflow-hidden border-4 border-white/20 bg-black/40 backdrop-blur-md animate-float-3d">
            
            <img 
              src={DEMO_IMAGE} 
              alt="High Quality" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 animate-scanner">
              <img 
                src={DEMO_IMAGE} 
                alt="Blurry" 
                className="w-full h-full object-cover blur-[8px] scale-105 brightness-90"
              />
              <div className="absolute right-0 top-0 bottom-0 w-1.5 bg-cyan-400 shadow-[0_0_20px_#22d3ee,0_0_40px_#22d3ee]" />
            </div>

            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/30 pointer-events-none" />

          </div>
        </div>

      </div>
    </div>
  );
}