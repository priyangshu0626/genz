import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, MessageSquare, Zap, Target, Briefcase, Smile, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';

const examples = [
  { in: "bro this assignment cooked me 💀", out: "I found this assignment extremely challenging." },
  { in: "Per my previous email.", out: "Bro I literally already told you 😭🙏" },
  { in: "nah that's wild 💀", out: "That is quite surprising." },
  { in: "let's circle back", out: "I ain't reading all that but we'll talk later 🗣️" },
];

export default function Landing() {
  const [currentExample, setCurrentExample] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentExample((prev) => (prev + 1) % examples.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full max-w-7xl mx-auto px-6 pt-20 pb-32 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-8 text-sm font-medium text-brand-blue"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-blue"></span>
          </span>
          Bridgify AI is now in public beta
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-bebas text-7xl md:text-9xl mb-6 text-white tracking-wider"
        >
          <span className="text-gradient">BRIDGIFY</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-3xl text-white/70 max-w-3xl mb-10"
        >
          Because every generation deserves subtitles. <br/>
          <span className="text-white font-semibold">Translate brainrot into boardroom English.</span>
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Link to="/translator">
            <button className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-brand-purple to-brand-blue text-white font-bold text-lg shadow-[0_0_30px_rgba(176,38,255,0.4)] hover:shadow-[0_0_50px_rgba(176,38,255,0.6)] hover:scale-105 transition-all flex items-center justify-center gap-2">
              Try Now <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 rounded-full glass-card text-white font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            Watch Demo
          </button>
        </motion.div>

        {/* Live Example Card */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-20 w-full max-w-4xl glass-card p-1"
        >
          <div className="bg-brand-dark/80 rounded-2xl p-6 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-purple to-brand-blue"></div>
            <div className="grid md:grid-cols-2 gap-8 relative z-10">
              <div className="flex flex-col">
                <span className="text-white/50 text-sm font-semibold mb-2 uppercase tracking-wider">Input</span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`in-${currentExample}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl md:text-2xl font-medium"
                  >
                    "{examples[currentExample].in}"
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="flex flex-col relative">
                <div className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-purple/20 items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-brand-purple" />
                </div>
                <span className="text-white/50 text-sm font-semibold mb-2 uppercase tracking-wider">AI Translation</span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`out-${currentExample}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5 }}
                    className="text-xl md:text-2xl font-medium text-brand-blue"
                  >
                    "{examples[currentExample].out}"
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section id="features" className="w-full max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl mb-4 text-white">Why Bridgify?</h2>
          <p className="text-xl text-white/60">Cross-generation messaging solved.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Bot className="w-8 h-8 text-brand-purple" />, title: "AI Translation Engine", desc: "Powered by advanced LLMs trained on millions of TikToks and corporate emails." },
            { icon: <Briefcase className="w-8 h-8 text-brand-blue" />, title: "Workplace Harmony", desc: "Reduce HR complaints by translating Gen Z interns into middle-management speak." },
            { icon: <Smile className="w-8 h-8 text-pink-400" />, title: "Meme Aware", desc: "We understand the difference between '💀', '😭', and '🙏'." },
          ].map((feat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6">
                {feat.icon}
              </div>
              <h3 className="text-2xl font-semibold mb-3">{feat.title}</h3>
              <p className="text-white/60 leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="w-full max-w-7xl mx-auto px-6 py-20 relative">
        <div className="text-center mb-16">
          <h2 className="font-bebas text-5xl mb-4 text-white">Pricing</h2>
          <p className="text-xl text-white/60">Invest in your company's communication.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free */}
          <div className="glass-card p-8 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">Intern</h3>
            <div className="text-4xl font-bold mb-6">Free</div>
            <ul className="flex-grow space-y-4 mb-8">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> 20 translations/day</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> Basic Brainrot Meter</li>
            </ul>
            <button className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors font-semibold">Start Free</button>
          </div>
          
          {/* Pro */}
          <div className="glass-card p-8 flex flex-col relative border-brand-purple/50 bg-brand-purple/5 transform md:-translate-y-4">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-purple to-brand-blue px-4 py-1 rounded-full text-sm font-bold">MOST POPULAR</div>
            <h3 className="text-2xl font-bold mb-2">Manager</h3>
            <div className="text-4xl font-bold mb-6">$12<span className="text-lg text-white/50 font-normal">/mo</span></div>
            <ul className="flex-grow space-y-4 mb-8">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-purple" /> Unlimited translations</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-purple" /> Slack integration</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-purple" /> Gmail assistant</li>
            </ul>
            <button className="w-full py-3 rounded-full bg-gradient-to-r from-brand-purple to-brand-blue font-semibold shadow-lg hover:shadow-[0_0_20px_rgba(176,38,255,0.4)] transition-all">Go Pro</button>
          </div>

          {/* Enterprise */}
          <div className="glass-card p-8 flex flex-col">
            <h3 className="text-2xl font-bold mb-2">CEO</h3>
            <div className="text-4xl font-bold mb-6">Custom</div>
            <ul className="flex-grow space-y-4 mb-8">
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-white/50" /> HR dashboard</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-white/50" /> Team analytics</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-white/50" /> AI workplace optimization</li>
            </ul>
            <button className="w-full py-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors font-semibold">Contact Sales</button>
          </div>
        </div>
      </section>

      {/* Shark Tank / Investors */}
      <section className="w-full bg-black/50 py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="font-bebas text-4xl mb-12 text-white/80">What Investors Are Saying</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="italic text-lg text-white/70">"This might actually save workplace communication."</div>
            <div className="italic text-lg text-white/70">"I still don't understand Gen Z, but now I'm less scared."</div>
            <div className="italic text-lg text-white/70">"Finally, corporate subtitles."</div>
          </div>
        </div>
      </section>

    </div>
  );
}
