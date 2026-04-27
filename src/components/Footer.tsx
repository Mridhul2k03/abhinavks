import { Globe, ExternalLink, MessageSquare, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 py-20 border-t border-white/5 bg-black mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white mb-6">
              Let's Build <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Something Great.</span>
            </h2>
            <p className="text-zinc-500 max-w-sm">
              Designing, implementing, and securing robust network infrastructures for the modern enterprise.
            </p>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-6">
            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-cyan-400 transition-all border border-white/5 hover:border-cyan-500/30">
                <Globe className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-cyan-400 transition-all border border-white/5 hover:border-cyan-500/30">
                <ExternalLink className="w-5 h-5" />
              </a>
              <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-cyan-400 transition-all border border-white/5 hover:border-cyan-500/30">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="mailto:contact@example.com" className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-emerald-400 transition-all border border-white/5 hover:border-emerald-500/30">
                <Mail className="w-5 h-5" />
              </a>
            </div>
            <p className="text-zinc-600 text-sm font-medium">
              &copy; {new Date().getFullYear()} Abhinav. Network Engineer.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
