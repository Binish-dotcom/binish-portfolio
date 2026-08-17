import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { profile } from '../data/siteData';

const footerLinks = [
  { label: 'Home', hash: '' },
  { label: 'About', hash: 'about' },
  { label: 'Projects', hash: 'projects' },
  { label: 'Skills', hash: 'skills' },
  { label: 'Experience', hash: 'experience' },
  { label: 'Education', hash: 'education' },
];

const Footer = () => (
  <footer className="bg-navy-900 border-t border-white/10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <div className="text-lg font-bold text-white">Binish Portfolio</div>
          <div className="text-xs text-slate-400">Full Stack MERN Developer • {profile.location}</div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-300">
          {footerLinks.map((item) => (
            <Link key={item.label} to={`/#${item.hash}`} className="hover:text-sky-400 transition-colors">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4 text-slate-300">
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="GitHub">
            <Github size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="LinkedIn">
            <Linkedin size={18} />
          </a>
          <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-slate-400">
        © 2026 Binish Fatima. All rights reserved. Built with React.js & Tailwind CSS.
      </div>
    </div>
  </footer>
);

export default Footer;
