import { useState, useCallback, useEffect } from 'react';
import axios from 'axios';
import { UploadCloud, Image as ImageIcon, Download, CheckCircle2, AlertCircle, Zap, Palette, Cpu } from 'lucide-react';
import { ReactCompareSlider, ReactCompareSliderImage } from 'react-compare-slider';
import confetti from 'canvas-confetti';

// Tech puns with matching emojis!
const TECH_PUNS = [
  "Waking up the cloud GPUs... 🌩️⚡",
  "Bribing the neural network... 🤖💰",
  "Downloading more RAM... 💾🚀",
  "Teaching pixels how to behave... 🏫🎨",
  "Polishing the digital artifacts... ✨🧹",
  "Reticulating splines... 🕸️📐",
  "Counting to infinity... twice... ♾️⏳",
  "Applying mathematical magic... 🧙‍♂️🔢"
];

export default function Workspace() {
  const [mode, setMode] = useState('fast'); 
  const [lqImage, setLqImage] = useState(null);
  const [refImage, setRefImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [isDraggingLq, setIsDraggingLq] = useState(false);
  const [isDraggingRef, setIsDraggingRef] = useState(false);
  const [punIndex, setPunIndex] = useState(0);

  const FAST_API_URL = "https://tannu-learning--face-restoration-api-fast-endpoint.modal.run/";
  const STUDIO_API_URL = "https://tannu-learning--face-restoration-api-studio-endpoint.modal.run/";

  useEffect(() => {
    let interval;
    if (isLoading) {
      interval = setInterval(() => {
        setPunIndex((prev) => (prev + 1) % TECH_PUNS.length);
      }, 3500); 
    } else {
      setPunIndex(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const onDragOver = useCallback((e, type) => {
    e.preventDefault();
    type === 'lq' ? setIsDraggingLq(true) : setIsDraggingRef(true);
  }, []);

  const onDragLeave = useCallback((e, type) => {
    e.preventDefault();
    type === 'lq' ? setIsDraggingLq(false) : setIsDraggingRef(false);
  }, []);

  const onDrop = useCallback((e, type) => {
    e.preventDefault();
    type === 'lq' ? setIsDraggingLq(false) : setIsDraggingRef(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      type === 'lq' ? setLqImage(file) : setRefImage(file);
    }
  }, []);

  const handleFileSelect = (e, type) => {
    const file = e.target.files[0];
    if (file) type === 'lq' ? setLqImage(file) : setRefImage(file);
  };

  const handleRestore = async () => {
    if (!lqImage) return setError("Please upload a degraded image first.");
    if (mode === 'studio' && !refImage) return setError("Studio mode requires a high-quality reference image.");

    setIsLoading(true);
    setError('');
    setResultImage(null);

    const formData = new FormData();
    formData.append(mode === 'fast' ? 'image' : 'lq_image', lqImage);
    if (mode === 'studio') formData.append('ref_image', refImage);

    try {
      const url = mode === 'fast' ? FAST_API_URL : STUDIO_API_URL;
      const response = await axios.post(url, formData, { responseType: 'blob' });
      
      setResultImage(URL.createObjectURL(response.data));
      
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#22d3ee', '#3b82f6', '#a855f7', '#ffffff']
      });

    } catch (err) {
      console.error(err);
      setError("Server connection failed. Ensure your cloud backend is active.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await fetch(resultImage);
      const blob = await response.blob();
      
      if (window.showSaveFilePicker) {
        const handle = await window.showSaveFilePicker({
          suggestedName: `Restore_fy_${mode}_output.png`,
          types: [{ description: 'PNG Image', accept: { 'image/png': ['.png'] } }],
        });
        const writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
      } else {
        const a = document.createElement('a');
        a.href = resultImage;
        a.download = `Restore_fy_${mode}_output.png`;
        a.click();
      }
    } catch (err) {
      if (err.name !== 'AbortError') console.error("Save failed", err);
    }
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-80px)] overflow-hidden flex flex-col bg-transparent text-white p-6 md:p-12 font-sans selection:bg-cyan-500/30 z-10">
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;700;900&display=swap');
        div { font-family: 'Outfit', sans-serif; }
        
        /* Brought over from the Home page */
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

        /* Fun bouncing text animation for the puns */
        @keyframes fadePun {
          0% { opacity: 0; transform: translateY(10px); }
          20% { opacity: 1; transform: translateY(0); }
          80% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-10px); }
        }
        .pun-animate {
          animation: fadePun 3.5s infinite;
        }

        /* The Animated Laser Scanner for the Loading state */
        @keyframes scanWipe {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan-line {
          animation: scanWipe 2s linear infinite;
        }

        /* 3D Pop Out effect for the completion text */
        @keyframes popOut3D {
          0% { transform: scale(0.8) translateY(20px); text-shadow: 0 1px 0 #1e40af; opacity: 0; }
          60% { transform: scale(1.1) translateY(-10px); text-shadow: 0 1px 0 #1e40af, 0 2px 0 #1e3a8a, 0 3px 0 #172554, 0 4px 0 #0f172a, 0 5px 0 #020617, 0 10px 10px rgba(0,0,0,.4), 0 20px 20px rgba(0,0,0,.2); opacity: 1; }
          100% { transform: scale(1) translateY(0); text-shadow: 0 1px 0 #1e40af, 0 2px 0 #1e3a8a, 0 3px 0 #172554, 0 4px 0 #0f172a, 0 5px 0 #020617, 0 6px 1px rgba(0,0,0,.1), 0 0 5px rgba(0,0,0,.1), 0 1px 3px rgba(0,0,0,.3), 0 3px 5px rgba(0,0,0,.2), 0 5px 10px rgba(0,0,0,.25), 0 10px 10px rgba(0,0,0,.2), 0 20px 20px rgba(0,0,0,.15); opacity: 1; }
        }
        .text-3d-animate {
          color: #fff;
          animation: popOut3D 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }

        /* Moving grid background, matching the Home page */
        @keyframes panGrid {
          from { background-position: 0 0; }
          to { background-position: 60px 60px; }
        }
        .animate-bg-grid {
          animation: panGrid 4s linear infinite;
        }
      `}</style>

      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:30px_30px] animate-bg-grid opacity-30 pointer-events-none" />

      <div className="max-w-4xl mx-auto space-y-12 relative z-10">
        
        <div className="text-center space-y-4 pt-8">
          <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white drop-shadow-lg">
            <span className="animate-neon inline-block">Restoration</span> Workspace
          </h1>
          <p className="text-gray-400 text-lg">Configure your network and upload your images below.</p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/10 w-fit mx-auto backdrop-blur-md">
          <button 
            onClick={() => setMode('fast')}
            disabled={isLoading}
            className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${mode === 'fast' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.3)]' : 'text-gray-400 hover:text-white border border-transparent'} disabled:opacity-50`}
          >
            <Zap className="w-5 h-5" /> Fast Mode
          </button>
          <button 
            onClick={() => setMode('studio')}
            disabled={isLoading}
            className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 flex items-center gap-2 ${mode === 'studio' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,0.3)]' : 'text-gray-400 hover:text-white border border-transparent'} disabled:opacity-50`}
          >
            <Palette className="w-5 h-5" /> Studio Mode
          </button>
        </div>

        {/* Dynamic Area: Shows Upload Boxes OR the Loading Scanner Video Effect */}
        {isLoading && lqImage ? (
          <div className="max-w-md mx-auto relative rounded-3xl overflow-hidden border-2 border-cyan-500 shadow-[0_0_30px_rgba(6,182,212,0.3)] aspect-square bg-black">
            <img 
              src={URL.createObjectURL(lqImage)} 
              alt="Processing" 
              className="w-full h-full object-cover blur-[2px] opacity-70"
            />
            {/* The animated horizontal laser scanning down the image */}
            <div className="absolute left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_20px_#22d3ee,0_0_40px_#22d3ee] animate-scan-line z-20" />
            <div className="absolute inset-0 bg-cyan-500/10 animate-pulse mix-blend-overlay" />
            
            <div className="absolute inset-0 flex items-center justify-center z-30">
               <div className="bg-black/60 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full text-cyan-400 font-bold animate-pulse flex items-center gap-2">
                 <Cpu className="w-5 h-5 animate-spin" /> Enhancing Matrix...
               </div>
            </div>
          </div>
        ) : (
          <div className={`grid gap-6 transition-all duration-500 ${mode === 'studio' ? 'md:grid-cols-2' : 'max-w-xl mx-auto'}`}>
            <div 
              onDragOver={(e) => onDragOver(e, 'lq')}
              onDragLeave={(e) => onDragLeave(e, 'lq')}
              onDrop={(e) => onDrop(e, 'lq')}
              className={`relative flex flex-col items-center justify-center h-72 border-2 border-dashed rounded-3xl transition-all duration-300 group backdrop-blur-sm ${isDraggingLq ? 'border-cyan-400 bg-cyan-900/20 scale-[1.02]' : 'border-white/20 bg-white/5 hover:border-cyan-500/50 hover:bg-white/10'} ${lqImage ? 'border-green-500/50 bg-green-900/20' : ''}`}
            >
              <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" onChange={(e) => handleFileSelect(e, 'lq')} />
              {lqImage ? (
                <div className="flex flex-col items-center text-green-400 z-20">
                  <CheckCircle2 className="w-16 h-16 mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
                  <span className="font-bold text-lg text-white">{lqImage.name}</span>
                </div>
              ) : (
                <div className="flex flex-col items-center text-gray-400 pointer-events-none">
                  <UploadCloud className="w-16 h-16 mb-4 text-white/50 group-hover:text-cyan-400 transition-colors" />
                  <span className="font-bold text-lg text-white">Upload Degraded Image</span>
                </div>
              )}
            </div>

            {mode === 'studio' && (
              <div 
                onDragOver={(e) => onDragOver(e, 'ref')}
                onDragLeave={(e) => onDragLeave(e, 'ref')}
                onDrop={(e) => onDrop(e, 'ref')}
                className={`relative flex flex-col items-center justify-center h-72 border-2 border-dashed rounded-3xl transition-all duration-300 group backdrop-blur-sm animate-in fade-in zoom-in-95 ${isDraggingRef ? 'border-blue-400 bg-blue-900/20 scale-[1.02]' : 'border-white/20 bg-white/5 hover:border-blue-500/50 hover:bg-white/10'} ${refImage ? 'border-green-500/50 bg-green-900/20' : ''}`}
              >
                <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" accept="image/*" onChange={(e) => handleFileSelect(e, 'ref')} />
                {refImage ? (
                  <div className="flex flex-col items-center text-green-400 z-20">
                    <CheckCircle2 className="w-16 h-16 mb-4 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]" />
                    <span className="font-bold text-lg text-white">{refImage.name}</span>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-gray-400 pointer-events-none">
                    <ImageIcon className="w-16 h-16 mb-4 text-white/50 group-hover:text-blue-400 transition-colors" />
                    <span className="font-bold text-lg text-white">Upload HQ Reference</span>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {error && (
          <div className="flex items-center justify-center gap-3 p-4 bg-red-900/30 border border-red-500/50 rounded-xl text-red-200 font-medium animate-in slide-in-from-top-4">
            <AlertCircle className="w-5 h-5" /> {error}
          </div>
        )}

        <div className="flex flex-col items-center justify-center pt-4">
          <button 
            onClick={handleRestore}
            disabled={isLoading || !lqImage || (mode === 'studio' && !refImage)}
            className="group relative px-12 py-5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl font-black text-xl hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed transition-all shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] overflow-hidden w-full max-w-md"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <div className="relative flex justify-center items-center gap-3">
              {isLoading ? (
                <><div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" /> Processing Network...</>
              ) : (
                <><Cpu className="w-6 h-6" /> Initialize Network</>
              )}
            </div>
          </button>
          
          {isLoading && (
            <div className="h-8 mt-4 overflow-hidden flex items-center justify-center">
              <span key={punIndex} className="text-cyan-400 font-medium text-lg pun-animate">
                {TECH_PUNS[punIndex]}
              </span>
            </div>
          )}
        </div>

        {resultImage && lqImage && !isLoading && (
          <div className="mt-8">
            <div className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[2rem] shadow-2xl backdrop-blur-xl">
              
              <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 text-center md:text-left">
                <div>
                  {/* Reduced size (text-3xl) and added the epic 3D pop-out animation */}
                  <h2 className="text-3xl md:text-4xl font-black text-3d-animate tracking-tight mb-2">Restoration Complete</h2>
                  <p className="text-cyan-400 font-medium mt-4 md:mt-1 animate-in fade-in delay-500">Drag the slider to compare details</p>
                </div>
                
                {/* Changed Icon and Text to Download */}
                <button 
                  onClick={handleDownload}
                  className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(6,182,212,0.4)] group"
                >
                  <Download className="w-6 h-6 group-hover:translate-y-1 transition-transform" /> 
                  Download HD Image
                </button>
              </div>
              
              <div className="rounded-2xl overflow-hidden w-full bg-[#02040A] border border-white/10 shadow-inner p-2 animate-in fade-in zoom-in-95 duration-700">
                <ReactCompareSlider
                  itemOne={<ReactCompareSliderImage src={URL.createObjectURL(lqImage)} alt="Original" style={{ objectFit: 'contain' }} />}
                  itemTwo={<ReactCompareSliderImage src={resultImage} alt="Restored" style={{ objectFit: 'contain' }} />}
                  className="w-full h-[50vh] md:h-[65vh] rounded-xl overflow-hidden"
                />
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}