import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { UserRole } from '../data/mockData';

interface HeaderProps {
  activeRole: UserRole;
  onMenuToggle: () => void;
  menuOpen: boolean;
}

const navLinks = ['Tableau de bord', 'Projets', 'Documents', 'Equipe', 'Parametres'];

export default function Header({ activeRole, onMenuToggle, menuOpen }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const roleLabels: Record<UserRole, string> = {
    client: 'Espace Client',
    chef: 'Espace Chef de projet',
    agence: 'Espace Agence',
    admin: 'Administration',
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-white/10 bg-[#0a0e1a]/80 backdrop-blur-2xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.6 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#007BFF] to-[#7B1FA2] sm:h-10 sm:w-10"
          >
            <span className="text-sm font-black text-white sm:text-base">3C</span>
          </motion.div>
          <div>
            <h1 className="text-base font-bold tracking-tight text-white sm:text-lg">
              3C Studio
            </h1>
            <p className="hidden text-xs text-white/40 sm:block">{roleLabels[activeRole]}</p>
          </div>
        </div>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="/"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ y: -2 }}
              className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                i === 0 ? 'text-white' : 'text-white/50 hover:text-white'
              }`}
            >
              {link}
              {i === 0 && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
                />
              )}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80 backdrop-blur-sm sm:block"
            type="button"
          >
            Notifications
            <span className="ml-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#007BFF] text-[10px] font-bold text-white">
              3
            </span>
          </motion.button>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden h-9 w-9 overflow-hidden rounded-full ring-2 ring-[#40E0D0]/50 sm:block sm:h-10 sm:w-10"
          >
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop"
              alt="Profil utilisateur"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <button
            type="button"
            onClick={onMenuToggle}
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-lg border border-white/10 bg-white/5 lg:hidden"
            aria-label="Menu"
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-0.5 w-5 bg-white"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="block h-0.5 w-5 bg-white"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a0e1a]/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="/"
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
