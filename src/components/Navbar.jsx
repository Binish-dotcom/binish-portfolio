import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Menu, X, Terminal } from 'lucide-react';

// Order mirrors the reference site's nav sequence: Home, About, Projects, Skills, Experience, Education
const navItems = [
  { label: 'Home', hash: '' },
  { label: 'About', hash: 'about' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Education', hash: 'education' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const onHome = location.pathname === '/';

  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-navy-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-navy-900 group">
          <span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-navy-900 to-sky-500 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-navy-900/10 group-hover:scale-105 transition-transform">
            BF
          </span>
          <span className="text-navy-900">
            Binish Fatima<span className="text-sky-500">.dev</span>
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-navy-800">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={onHome ? `#${item.hash}` : `/#${item.hash}`}
              className="relative py-1 transition-colors hover:text-sky-500 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-sky-500 after:w-0 hover:after:w-full after:transition-all"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/playground"
            className="px-4 py-2 rounded-lg bg-white border border-navy-900/15 hover:border-sky-500/50 text-navy-800 text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <Terminal size={16} className="text-sky-500" /> API Playground
          </Link>
          <Link
            to="/resume"
            className="px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-xs font-semibold flex items-center gap-2 transition-colors"
          >
            <FileText size={16} /> View CV
          </Link>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-navy-800 hover:text-sky-500"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-white border-b border-navy-900/10 px-4 pt-2 pb-6 flex flex-col gap-4 overflow-hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={onHome ? `#${item.hash}` : `/#${item.hash}`}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-navy-800 hover:text-sky-500"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/playground"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-left text-navy-800 font-medium flex items-center gap-2"
            >
              <Terminal size={16} className="text-sky-500" /> API Playground
            </Link>
            <Link
              to="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-left text-sky-500 font-medium flex items-center gap-2"
            >
              <FileText size={16} /> View Official CV
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
