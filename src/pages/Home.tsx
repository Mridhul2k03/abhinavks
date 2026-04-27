import { motion } from 'framer-motion';
import { Network, Server, Shield, Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="flex flex-col min-h-screen pt-20">
      <section className="relative flex-grow flex items-center justify-center px-6 lg:px-8 overflow-hidden">
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"></div>

        <motion.div 
          className="relative z-10 max-w-7xl mx-auto w-full"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-8 text-cyan-400">
            <Network className="w-6 h-6" />
            <span className="font-mono text-sm tracking-widest uppercase font-semibold">Netwokr Engineer</span>
          </motion.div>
          
          <motion.h1 
            variants={itemVariants}
            className="text-6xl sm:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] text-white mb-8"
          >
            ABHINAV K S <br/>
            {/* <span className="text-zinc-600">K</span> S */}
          </motion.h1>
          
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-20 mt-12 md:mt-24">
            <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed max-w-lg">
              I'm Abhinav, a Network Engineer specializing in scalable enterprise infrastructure, zero-trust security, and hybrid cloud integration.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 items-start">
              <Link to="/contact" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-black bg-white rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
                <span className="relative z-10">Start a Project</span>
                <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-cyan-300 to-emerald-300 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </Link>
              <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 font-medium text-white border border-white/20 rounded-full hover:bg-white/5 transition-colors">
                Explore Experience
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Modern Value Props */}
      <section className="py-32 px-6 lg:px-8 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20"
          >
            <div className="space-y-6">
              <Server className="w-10 h-10 text-cyan-400" />
              <h3 className="text-2xl font-bold">Enterprise Core</h3>
              <p className="text-zinc-500 leading-relaxed">
                Designing ultra-low latency, highly available data center architectures with Cisco, Juniper, and Arista silicon.
              </p>
            </div>
            <div className="space-y-6">
              <Shield className="w-10 h-10 text-emerald-400" />
              <h3 className="text-2xl font-bold">Zero Trust Security</h3>
              <p className="text-zinc-500 leading-relaxed">
                Implementing rigorous micro-segmentation and robust NGFW policies utilizing Palo Alto and Fortinet ecosystems.
              </p>
            </div>
            <div className="space-y-6">
              <Cloud className="w-10 h-10 text-zinc-300" />
              <h3 className="text-2xl font-bold">Hybrid Cloud</h3>
              <p className="text-zinc-500 leading-relaxed">
                Bridging on-premise iron with AWS and Azure perimeters through Direct Connect, ExpressRoute, and modern SD-WAN.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
