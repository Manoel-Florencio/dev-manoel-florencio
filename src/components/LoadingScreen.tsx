import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu } from 'lucide-react';

const LoadingScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-cyber-navy z-[10000] flex flex-col items-center justify-center p-6"
        >
          <div className="absolute inset-0 cyber-grid opacity-10" />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-4 mb-12"
          >
            <Cpu className="text-cyber-blue w-12 h-12 animate-pulse" />
            <h2 className="text-3xl font-display font-black tracking-tighter">
              MF<span className="text-cyber-blue">.DEV</span>
            </h2>
          </motion.div>

          <div className="w-full max-w-md">
            <div className="flex justify-between font-mono text-[10px] mb-2 opacity-50">
              <span>INITIALIZING SYSTEM...</span>
              <span>{percent > 100 ? 100 : percent}%</span>
            </div>
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
               <motion.div 
                 className="h-full bg-cyber-blue shadow-[0_0_15px_rgba(0,229,255,0.8)]"
                 initial={{ width: 0 }}
                 animate={{ width: `${percent}%` }}
               />
            </div>
            <div className="mt-4 flex gap-1 justify-center">
               {[...Array(5)].map((_, i) => (
                 <motion.div 
                   key={i}
                   animate={{ opacity: [0.2, 1, 0.2] }}
                   transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                   className="w-1 h-1 bg-cyber-blue rounded-full"
                 />
               ))}
            </div>
          </div>

          <div className="absolute bottom-12 font-mono text-[8px] opacity-20 text-center tracking-[0.4em]">
             AUTHENTICATION: BYPASS_AUTH_0x44<br />
             ENCRYPTION: AES_256_ENABLED<br />
             PORT: 3000 / STATUS: LISTENING
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
