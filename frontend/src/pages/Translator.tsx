import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRightLeft, Copy, Trash2, RefreshCw, Sparkles, Activity, AlertTriangle, SmilePlus, Briefcase } from 'lucide-react';
import { cn } from '../lib/utils';

const presetChips = [
  "Per my previous email", "bro I'm cooked", "this presentation ate", 
  "Please do the needful", "bet", "iykyk", "let's circle back", 
  "nah that's wild", "delulu is the solulu"
];

const loadingTexts = [
  "Reducing brainrot...", "Decoding Gen Z slang...", 
  "Generating corporate trauma...", "Converting LinkedIn energy...", 
  "Please do the needful...", "Translating emotional damage..."
];

export default function Translator() {
  const [mode, setMode] = useState<'z2m' | 'm2z'>('z2m');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isTranslating, setIsTranslating] = useState(false);
  const [loadingTextIndex, setLoadingTextIndex] = useState(0);

  // Stats
  const emojiCount = (input.match(/[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu) || []).length;
  const wordCount = input.trim().split(/\s+/).filter(w => w.length > 0).length;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTranslating) {
      interval = setInterval(() => {
        setLoadingTextIndex(prev => (prev + 1) % loadingTexts.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isTranslating]);

  const handleTranslate = async () => {
    if (!input.trim()) return;
    setIsTranslating(true);
    setOutput('');
    
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      if (!apiUrl) throw new Error("No API URL configured");
      
      const res = await fetch(`${apiUrl}/translate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, mode })
      });

      if (!res.ok) throw new Error("API Error");
      
      const data = await res.json();
      setOutput(data.translated_text);
      setIsTranslating(false);
    } catch (error) {
      console.warn("Backend unavailable or not configured. Using fallback mock translation.");
      // Fallback Simulate API Call
      setTimeout(() => {
        let result = "";
        if (mode === 'z2m') {
          result = "I understand your perspective, however, we must prioritize our strategic objectives moving forward.";
        } else {
          result = "nah bro that's actually wild 💀 ain't no way we doing all that rn";
        }
        setOutput(result);
        setIsTranslating(false);
      }, 2000);
    }
  };

  const getBrainrotLevel = () => {
    if (wordCount === 0) return { label: "Normal", color: "text-green-400" };
    if (mode === 'z2m') {
      if (emojiCount > 3) return { label: "Beyond Recovery", color: "text-red-500" };
      if (input.includes("skibidi") || input.includes("rizz")) return { label: "Chronically Online", color: "text-pink-500" };
      if (wordCount > 10) return { label: "TikTok Addict", color: "text-purple-400" };
      return { label: "Mildly Online", color: "text-blue-400" };
    }
    return { label: "Normal", color: "text-green-400" };
  };

  const getCorporateTrauma = () => {
    if (wordCount === 0) return { label: "Chill", color: "text-green-400" };
    if (mode === 'm2z') {
      if (input.toLowerCase().includes("per my last email")) return { label: "\"Per My Previous Email\"", color: "text-red-500" };
      if (input.length > 100) return { label: "Middle Management", color: "text-orange-400" };
      if (wordCount > 10) return { label: "HR Approved", color: "text-blue-400" };
      return { label: "LinkedIn User", color: "text-purple-400" };
    }
    return { label: "Chill", color: "text-green-400" };
  };

  const showAttentionSpanMode = input.length > 150;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 flex flex-col items-center">
      
      {/* Header & Toggle */}
      <div className="w-full flex flex-col items-center mb-12 relative z-10">
        <h1 className="font-bebas text-5xl md:text-6xl mb-8 tracking-wide text-center">Translation <span className="text-gradient">Engine</span></h1>
        
        <div className="glass-card p-2 rounded-full inline-flex items-center gap-2">
          <button 
            onClick={() => { setMode('z2m'); setOutput(''); }}
            className={cn(
              "px-6 py-3 rounded-full text-sm font-bold transition-all",
              mode === 'z2m' ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-lg" : "text-white/60 hover:text-white hover:bg-white/5"
            )}
          >
            Gen Z <ArrowRightLeft className="inline w-4 h-4 mx-2" /> Millennial
          </button>
          <button 
            onClick={() => { setMode('m2z'); setOutput(''); }}
            className={cn(
              "px-6 py-3 rounded-full text-sm font-bold transition-all",
              mode === 'm2z' ? "bg-gradient-to-r from-brand-purple to-brand-blue text-white shadow-lg" : "text-white/60 hover:text-white hover:bg-white/5"
            )}
          >
            Millennial <ArrowRightLeft className="inline w-4 h-4 mx-2" /> Gen Z
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className={cn(
        "w-full grid gap-6 transition-all duration-500 relative z-10",
        showAttentionSpanMode ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-1 lg:grid-cols-2"
      )}>
        
        {/* Input Box */}
        <div className="glass-card flex flex-col overflow-hidden group">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <span className="font-bold tracking-wider text-sm text-white/50 uppercase">
              {mode === 'z2m' ? 'Gen Z Input' : 'Millennial Input'}
            </span>
            <button onClick={() => setInput('')} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/50 hover:text-white">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === 'z2m' ? "Type some brainrot here..." : "Type your corporate jargon here..."}
            className="flex-grow w-full h-64 p-6 bg-transparent border-none resize-none focus:outline-none text-xl md:text-2xl placeholder-white/20"
          />
          <div className="p-4 bg-black/20 flex flex-wrap gap-2">
            {presetChips.slice(0, 5).map(chip => (
              <button 
                key={chip}
                onClick={() => setInput(chip)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/20 transition-colors text-white/70"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button (Mobile centered, desktop hidden if not careful, actually let's just make it a floating button or integrated) */}
        {/* We will integrate the Translate button into a bottom bar or between on desktop */}

        {/* Output Box */}
        <div className="glass-card flex flex-col overflow-hidden relative">
          <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
            <span className="font-bold tracking-wider text-sm text-brand-blue uppercase">
              {mode === 'z2m' ? 'Corporate English' : 'Gen Z Translation'}
            </span>
            <div className="flex gap-2">
              <button onClick={() => navigator.clipboard.writeText(output)} className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/50 hover:text-white" title="Copy">
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex-grow w-full h-64 p-6 relative overflow-y-auto">
            {isTranslating ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-10">
                <div className="w-12 h-12 border-4 border-brand-purple border-t-transparent rounded-full animate-spin mb-4"></div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={loadingTextIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-white/80 font-medium"
                  >
                    {loadingTexts[loadingTextIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            ) : output ? (
              <p className="text-xl md:text-2xl font-medium text-white/90 whitespace-pre-wrap">{output}</p>
            ) : (
              <p className="text-xl md:text-2xl text-white/20 italic">Translation will appear here...</p>
            )}
          </div>
          <div className="p-4 bg-black/20 flex gap-4">
             <button 
              onClick={handleTranslate}
              disabled={isTranslating || !input.trim()}
              className="flex-grow py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-blue font-bold shadow-lg hover:shadow-[0_0_20px_rgba(176,38,255,0.4)] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              Translate Now
            </button>
             {output && (
              <button 
                onClick={handleTranslate}
                className="px-6 py-3 rounded-xl glass-card font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Attention Span Mode Feature */}
        <AnimatePresence>
          {showAttentionSpanMode && (
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-card flex flex-col overflow-hidden border-pink-500/50 shadow-[0_0_30px_rgba(236,72,153,0.2)]"
            >
              <div className="p-4 bg-pink-500/20 border-b border-pink-500/30 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-pink-500" />
                <span className="font-bold tracking-wider text-sm text-pink-500 uppercase">Attention Span Mode</span>
              </div>
              <div className="flex-grow p-4 relative flex items-center justify-center bg-black">
                <div className="absolute inset-0 opacity-50 bg-[url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnYydWhsYWpudjJ5cGZwcjNwdm53cXhlMzB4MjRyeXRxcHV3aXBweiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/kFgzrTt79Pd5IqcKEp/giphy.gif')] bg-cover bg-center"></div>
                <div className="relative z-10 glass-card p-4 text-center">
                  <p className="font-bebas text-2xl text-white drop-shadow-lg">TL;DR Detected</p>
                  <p className="text-xs text-white/70">Subway Surfers gameplay engaged to maintain focus.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Analytics Meters */}
      <div className="w-full mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <Activity className="w-8 h-8 text-brand-purple mb-4" />
          <h3 className="font-bold text-lg mb-2">Brainrot Meter</h3>
          <p className={cn("font-bebas text-3xl tracking-wide", getBrainrotLevel().color)}>
            {getBrainrotLevel().label}
          </p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <Briefcase className="w-8 h-8 text-brand-blue mb-4" />
          <h3 className="font-bold text-lg mb-2">Corporate Trauma</h3>
          <p className={cn("font-bebas text-3xl tracking-wide", getCorporateTrauma().color)}>
            {getCorporateTrauma().label}
          </p>
        </div>
        <div className="glass-card p-6 flex flex-col items-center text-center">
          <SmilePlus className="w-8 h-8 text-pink-400 mb-4" />
          <h3 className="font-bold text-lg mb-2">Emoji Density</h3>
          <p className="font-bebas text-3xl tracking-wide text-white">
            {emojiCount} <span className="text-lg font-sans text-white/50">detected</span>
          </p>
        </div>
      </div>
    </div>
  );
}
