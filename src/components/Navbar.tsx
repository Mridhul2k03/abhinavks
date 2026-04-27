import { Link, useLocation } from 'react-router-dom';
import { Home, User, Code2, Award, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/', icon: <Home className="w-5 h-5" /> },
    { name: 'About', path: '/about', icon: <User className="w-5 h-5" /> },
    { name: 'Skills', path: '/skills', icon: <Code2 className="w-5 h-5" /> },
    { name: 'Certifications', path: '/certifications', icon: <Award className="w-5 h-5" /> },
    { name: 'Contact', path: '/contact', icon: <Mail className="w-5 h-5" /> },
  ];

  return (
    <div className="fixed bottom-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <motion.nav 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-auto bg-white/5 border border-white/10 backdrop-blur-2xl rounded-full p-2 flex items-center gap-1 sm:gap-2 shadow-[0_0_40px_rgba(0,0,0,0.5)] shadow-black"
      >
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.name}
              to={link.path}
              className="relative group px-4 py-3 rounded-full flex items-center justify-center transition-all duration-500 ease-out"
            >
              {isActive && (
                <motion.div
                  layoutId="navbar-indicator"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-cyan-400' : 'text-zinc-400 group-hover:text-white'}`}>
                {link.icon}
              </span>
              
              {/* Tooltip */}
              <div className="absolute -top-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-zinc-900 text-white text-xs font-medium px-3 py-1.5 rounded-lg border border-white/10 whitespace-nowrap pointer-events-none">
                {link.name}
              </div>
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}
