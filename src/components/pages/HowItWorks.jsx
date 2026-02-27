import { Zap, Palette, UploadCloud, Download, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Select Your Engine",
      icon: <Zap className="w-6 h-6 text-cyan-400" />,
      description: "Choose Fast Mode for quick, automated enhancements. For severely degraded photos, select Studio Mode to unlock deep facial reconstruction.",
      image: "/step1.png" // This points to the image you put in the public folder
    },
    {
      number: "02",
      title: "Provide the Data",
      icon: <UploadCloud className="w-6 h-6 text-blue-400" />,
      description: "Drag and drop your blurry image. If using Studio Mode, upload a high-quality reference photo of the same person to guide the AI's facial geometry.",
      image: "/step2.png"
    },
    {
      number: "03",
      title: "Initialize & Download",
      icon: <Download className="w-6 h-6 text-purple-400" />,
      description: "Click 'Initialize Network'. Once the neural processing is complete, use the slider to compare details, then click Download HD to save your file.",
      image: "/step3.png"
    }
  ];

  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden flex flex-col bg-transparent text-white p-6 md:p-12 font-sans">
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;700;900&display=swap');
        div { font-family: 'Outfit', sans-serif; }
        
        /* Neon text animation */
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

        /* 3D Pop-Out Effects */
        .perspective-container {
          perspective: 1500px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .translate-z-pop {
          transform: translateZ(60px);
        }
        .translate-z-bg {
          transform: translateZ(-20px);
        }
        /* Neon border animation around images */
        @keyframes neonBorderPulse {
          0% {
            box-shadow:
              0 0 0px rgba(56,189,248,0.0),
              0 0 10px rgba(56,189,248,0.4),
              0 0 25px rgba(168,85,247,0.5);
          }
          50% {
            box-shadow:
              0 0 5px rgba(56,189,248,0.6),
              0 0 20px rgba(56,189,248,0.9),
              0 0 45px rgba(168,85,247,0.9);
          }
          100% {
            box-shadow:
              0 0 0px rgba(56,189,248,0.0),
              0 0 10px rgba(56,189,248,0.4),
              0 0 25px rgba(168,85,247,0.5);
          }
        }
        .neon-frame {
          border-radius: 1rem;
          animation: neonBorderPulse 2.4s ease-in-out infinite;
        }

        /* Moving grid background, matching Home/Workspace */
        @keyframes panGrid {
          from { background-position: 0 0; }
          to { background-position: 60px 60px; }
        }
        .animate-bg-grid {
          animation: panGrid 4s linear infinite;
        }
      `}</style>

      {/* Background grid, aligned with Home/Workspace */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:30px_30px] animate-bg-grid opacity-30 pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-20 pt-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-sm font-bold tracking-wide mb-2 backdrop-blur-md">
            <Sparkles className="w-4 h-4" /> System Manual
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-white drop-shadow-2xl">
            How It <span className="animate-neon inline-block">Works</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Master the deep learning pipeline in three simple steps.
          </p>
        </div>

        {/* The 3D Step Cards */}
        <div className="grid lg:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="group perspective-container"
            >
              <div className="relative h-full bg-black/30 border border-white/20 rounded-3xl p-8 backdrop-blur-xl transition-all duration-500 preserve-3d group-hover:rotate-x-6 group-hover:-rotate-y-6 group-hover:bg-black/50 group-hover:border-cyan-500/50 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.7),0_0_50px_rgba(6,182,212,0.5)]">
                
                {/* Step Number Background */}
                <div className="absolute top-4 right-6 text-7xl font-black text-white/25 transition-transform duration-500 group-hover:translate-z-bg">
                  {step.number}
                </div>

                {/* Text Content */}
                <div className="relative z-10 space-y-4 transition-transform duration-500 group-hover:translateZ(30px)">
                  <div className="w-14 h-14 rounded-2xl bg-[#02040A] border border-white/10 flex items-center justify-center shadow-inner group-hover:border-cyan-500/50 transition-colors">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-wide">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed font-light">{step.description}</p>
                </div>

                {/* Image Container with zoom + neon frame */}
                <div className="mt-8 relative rounded-2xl overflow-hidden border border-cyan-400/40 bg-[#02040A] aspect-[4/3] transition-all duration-500 group-hover:shadow-[0_25px_60px_rgba(6,182,212,0.6)] group-hover:border-cyan-300/80">
                  {/* Subtle inner glow for the image */}
                  <div className="absolute inset-0 shadow-[inset_0_0_25px_rgba(0,0,0,0.9)] z-10 pointer-events-none" />
                  {/* Neon animated frame around the image */}
                  <div className="absolute inset-[6px] neon-frame pointer-events-none" />
                  {/* The Actual Image with zoom-in hover */}
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="absolute inset-0 w-full h-full object-cover object-top relative z-0 transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => e.target.style.opacity = 0} // Hides broken image icon if file is missing
                  />
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}