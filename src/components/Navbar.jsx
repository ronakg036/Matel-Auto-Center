import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', href: '/', type: 'page' },
    { name: 'Products', href: '/products', type: 'page' },
    { name: 'About', href: 'about', type: 'section' },
    { name: 'Services', href: 'services', type: 'section' },
    { name: 'Testimonials', href: 'testimonials', type: 'section' },
    { name: 'Contact', href: 'contact', type: 'section' },
  ];

  const handleNavigation = (link) => {
    setIsOpen(false);

    if (link.type === 'page') {
      navigate(link.href);
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(link.href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      const el = document.getElementById(link.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="fixed w-full top-0 z-50 border-b border-white/10 bg-dark/75 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16 sm:h-20">

          {/* 🔥 Logo */}
          <Link to="/" className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/5 px-3 py-2 backdrop-blur-md">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-sm font-black text-white shadow-panel">
              ⚙️
            </span>
            <span className="text-xl sm:text-2xl font-extrabold tracking-wide text-white whitespace-nowrap">
              MATEL
            </span>
            <span className="hidden sm:block text-slate-300 text-sm font-medium">
              Auto Center
            </span>
          </Link>

          {/* 🔥 Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 lg:gap-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link)}
                className="px-3 lg:px-4 py-2 rounded-xl text-sm lg:text-base text-slate-300 hover:text-white hover:bg-white/8 transition border border-transparent hover:border-white/10"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* 🔥 CTA */}
          <div className="hidden md:block">
            <Button
              size="sm"
              onClick={() =>
                handleNavigation({ type: 'page', href: '/products' })
              }
            >
              Browse Parts
            </Button>
          </div>

          {/* 🔥 Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl p-2"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* 🔥 Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden glass-panel border-t border-white/10"
          >
            <div className="flex flex-col px-4 py-4 gap-2">

              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavigation(link)}
                  className="w-full text-left py-3 px-4 rounded-xl text-slate-300 hover:text-white hover:bg-white/8 transition"
                >
                  {link.name}
                </button>
              ))}

              <Button
                className="w-full mt-2"
                onClick={() =>
                  handleNavigation({ type: 'page', href: '/products' })
                }
              >
                Browse Parts
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};