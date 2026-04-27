import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-6 lg:px-8 py-32 min-h-[80vh] flex flex-col justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-6">
          Say <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Hello.</span>
        </h1>
        <p className="text-xl text-zinc-400 mb-16 max-w-2xl font-light">
          Available for networking consulting, architecture reviews, or just a quick chat about infrastructure.
        </p>

        <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
          <div className="relative group">
            <input 
              type="text" 
              id="name" 
              required
              className="peer w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl text-white placeholder-transparent focus:border-cyan-400 focus:outline-none transition-colors" 
              placeholder="What's your name?"
            />
            <label 
              htmlFor="name" 
              className="absolute left-0 -top-6 text-sm font-medium text-zinc-500 transition-all peer-placeholder-shown:text-2xl peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-cyan-400 cursor-text"
            >
              What's your name?
            </label>
          </div>

          <div className="relative group">
            <input 
              type="email" 
              id="email" 
              required
              className="peer w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl text-white placeholder-transparent focus:border-cyan-400 focus:outline-none transition-colors" 
              placeholder="What's your email address?"
            />
            <label 
              htmlFor="email" 
              className="absolute left-0 -top-6 text-sm font-medium text-zinc-500 transition-all peer-placeholder-shown:text-2xl peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-cyan-400 cursor-text"
            >
              What's your email address?
            </label>
          </div>

          <div className="relative group">
            <textarea 
              id="message" 
              required
              rows={1}
              className="peer w-full bg-transparent border-b-2 border-white/20 py-4 text-2xl text-white placeholder-transparent focus:border-cyan-400 focus:outline-none transition-colors resize-none overflow-hidden" 
              placeholder="How can I help you?"
              onInput={(e) => {
                const target = e.target as HTMLTextAreaElement;
                target.style.height = 'auto';
                target.style.height = target.scrollHeight + 'px';
              }}
            ></textarea>
            <label 
              htmlFor="message" 
              className="absolute left-0 -top-6 text-sm font-medium text-zinc-500 transition-all peer-placeholder-shown:text-2xl peer-placeholder-shown:text-zinc-600 peer-placeholder-shown:top-4 peer-focus:-top-6 peer-focus:text-sm peer-focus:text-cyan-400 cursor-text"
            >
              How can I help you?
            </label>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            className="group mt-8 inline-flex items-center gap-4 text-2xl font-bold text-white hover:text-cyan-400 transition-colors"
          >
            Send Message 
            <span className="p-3 rounded-full bg-white/5 border border-white/10 group-hover:bg-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
              <ArrowRight className="w-6 h-6" />
            </span>
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
