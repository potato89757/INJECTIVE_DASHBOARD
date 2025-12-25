import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToDashboard = () => {
    document.getElementById('dashboard-start')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* 动态背景光晕 */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-inj-primary/20 blur-[120px] rounded-full animate-pulse"></div>
      
      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-white mb-6">
            INJECTIVE<br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-inj-primary to-inj-secondary">
              ECOSYSTEM
            </span>
          </h1>
          <p className="text-lg md:text-xl text-inj-muted max-w-2xl mx-auto mb-10 leading-relaxed">
            The premier destination for Web3 finance. Explore institutional-grade dApps 
            built on the fastest layer 1 blockchain.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={scrollToDashboard}
              className="px-8 py-4 bg-inj-primary hover:bg-inj-primary/80 text-white font-bold rounded-full transition-all shadow-[0_0_20px_rgba(139,92,246,0.5)]"
            >
              Explore Dashboard
            </button>
            <a 
              href="https://injective.com" 
              target="_blank"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 text-white font-bold rounded-full border border-white/10 transition-all"
            >
              Learn More
            </a>
          </div>
        </motion.div>
      </div>

      {/* 底部滑动指引 */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 flex flex-col items-center gap-2 cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
        onClick={scrollToDashboard}
      >
        <span className="text-xs tracking-widest uppercase">Scroll to Discover</span>
        <ChevronDown size={20} />
      </motion.div>
    </div>
  );
}