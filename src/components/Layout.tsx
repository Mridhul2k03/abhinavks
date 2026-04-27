import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { AnimatePresence, motion } from 'framer-motion';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-black text-white font-sans overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="fixed inset-0 bg-grid-white z-0 pointer-events-none opacity-20 mask-radial-gradient"></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <AnimatePresence mode="wait">
          <motion.main 
            key={location.pathname}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.6 }}
            className="flex-grow pb-32" // Padding bottom for the floating navbar
          >
            {children}
          </motion.main>
        </AnimatePresence>
        <Footer />
      </div>
      
      <Navbar />
    </div>
  );
}
