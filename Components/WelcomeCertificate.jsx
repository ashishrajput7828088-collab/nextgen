import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, CheckCircle2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
// Simple custom confetti component since external lib is not allowed
const SimpleConfetti = () => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    const colors = ['#FFC700', '#FF0000', '#2E3192', '#41BBC7'];
    const newPieces = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percent
      y: -10 - Math.random() * 50, // start above
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2
    }));
    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-[60]">
      {pieces.map((piece) => (
        <motion.div
          key={piece.id}
          initial={{ top: `${piece.y}%`, left: `${piece.x}%`, rotate: piece.rotation, opacity: 1 }}
          animate={{ top: '110%', rotate: piece.rotation + 360 + Math.random() * 360 }}
          transition={{ duration: piece.duration, delay: piece.delay, ease: "linear", repeat: Infinity }}
          style={{
            position: 'absolute',
            width: '10px',
            height: '10px',
            backgroundColor: piece.color,
          }}
        />
      ))}
    </div>
  );
};

export default function WelcomeCertificate() {
  const [isOpen, setIsOpen] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const hasSeen = localStorage.getItem('hasSeenWelcomeCertificate');
    if (!hasSeen) {
      const timer = setTimeout(() => setIsOpen(true), 1000);
      return () => clearTimeout(timer);
    }

    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenWelcomeCertificate', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <SimpleConfetti />
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.5, rotateX: 90 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.5, rotateX: -90 }}
            transition={{ type: "spring", duration: 0.8, bounce: 0.4 }}
            className="relative w-full max-w-3xl bg-white rounded-xl shadow-2xl overflow-hidden border-8 border-double border-yellow-500/50"
          >
            {/* Decorative Corners */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-8 border-l-8 border-yellow-600 rounded-tl-lg"></div>
            <div className="absolute top-0 right-0 w-16 h-16 border-t-8 border-r-8 border-yellow-600 rounded-tr-lg"></div>
            <div className="absolute bottom-0 left-0 w-16 h-16 border-b-8 border-l-8 border-yellow-600 rounded-bl-lg"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-8 border-r-8 border-yellow-600 rounded-br-lg"></div>

            {/* Robot Watermark */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
                <Bot className="w-96 h-96 text-black" />
            </div>

            <div className="relative z-10 p-12 text-center space-y-6">
               {/* Header */}
               <div className="space-y-2">
                 <motion.div 
                   initial={{ y: -20, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.3 }}
                   className="inline-block p-3 rounded-full bg-yellow-100 text-yellow-600 mb-4"
                 >
                   <Bot className="w-12 h-12" />
                 </motion.div>
                 <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 tracking-wider uppercase">
                   Certificate of Joining
                 </h1>
                 <p className="text-lg text-gray-500 font-serif italic">
                   Official NextGen Recognition
                 </p>
               </div>

               {/* Content */}
               <div className="py-8 border-t border-b border-gray-200 my-8">
                  <p className="text-xl text-gray-700 leading-relaxed">
                    This certificate is proudly presented to the newest Cadet
                  </p>
                  <h2 className="text-4xl font-bold text-blue-600 my-4 font-cursive" style={{ fontFamily: 'cursive' }}>
                    New Explorer
                  </h2>
                  <p className="text-lg text-gray-600 max-w-lg mx-auto">
                    For taking the first brave step into the universe of coding. 
                    Thank you for choosing <strong>NextGen</strong> as your launchpad to the future.
                  </p>
               </div>

               {/* Footer */}
               <div className="flex flex-col md:flex-row justify-between items-end px-12 pt-4">
                  <div className="text-center">
                    <div className="w-32 border-b-2 border-gray-400 mb-2"></div>
                    <p className="text-sm text-gray-500 font-serif">Unit-42 (Chief AI)</p>
                  </div>
                  
                  <div className="mb-4 md:mb-0">
                    <div className="w-24 h-24 bg-yellow-500/10 rounded-full flex items-center justify-center border-4 border-yellow-500/30 rotate-12">
                      <div className="text-center">
                        <div className="text-[10px] uppercase font-bold tracking-widest text-yellow-700">NextGen</div>
                        <div className="text-2xl font-bold text-yellow-600">★</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-yellow-700">Official</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="w-32 border-b-2 border-gray-400 mb-2">{new Date().toLocaleDateString()}</div>
                    <p className="text-sm text-gray-500 font-serif">Date</p>
                  </div>
               </div>

               <div className="pt-8">
                 <Button 
                   onClick={handleClose}
                   className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white px-8 py-6 text-lg rounded-full shadow-xl transition-all transform hover:scale-105 border-2 border-black hover:shadow-[0_0_25px_rgba(59,130,246,0.8)] relative overflow-hidden group"
                 >
                   <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 skew-y-12"></div>
                   <CheckCircle2 className="w-5 h-5 mr-2 relative z-10" /> 
                   <span className="relative z-10">Accept & Start Mission</span>
                 </Button>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}