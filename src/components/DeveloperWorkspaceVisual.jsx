import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import profilePhoto from '../assets/profile-photo.jpeg';

const DeveloperWorkspaceVisual = () => (
  <div className="relative w-full h-80 sm:h-96 rounded-2xl bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950 border border-slate-800 flex flex-col items-center justify-center p-6 text-center overflow-hidden">
    {/* Ambient glows */}
    <div className="absolute top-10 w-48 h-48 bg-accentCyan/20 rounded-full blur-3xl" />
    <div className="absolute bottom-10 w-48 h-48 bg-accentIndigo/20 rounded-full blur-3xl" />

    {/* Faint grid backdrop */}
    <div
      className="absolute inset-0 opacity-[0.06] pointer-events-none"
      style={{
        backgroundImage:
          'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
        backgroundSize: '32px 32px',
      }}
    />

    <motion.div
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      className="relative z-10 space-y-4 flex flex-col items-center"
    >
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-accentCyan to-accentIndigo p-[3px] shadow-2xl shadow-accentCyan/20">
        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
          <img
            src={profilePhoto}
            alt="Binish Fatima"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>

      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-accentCyan font-mono text-xs font-bold shadow-lg">
          <Sparkles size={14} /> Binish Fatima • MERN Architect
        </div>
        <div className="text-[11px] text-slate-400 font-mono">
          &lt;FullStackDeveloper stack="MERN" status="OpenToWork" /&gt;
        </div>
      </div>
    </motion.div>

    {/* Floating code snippets */}
    <div className="absolute top-8 right-6 hidden sm:block px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700/60 text-[10px] font-mono text-emerald-400">
      const app = express();
    </div>
    <div className="absolute bottom-8 left-6 hidden sm:block px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-700/60 text-[10px] font-mono text-indigo-300">
      await db.connect();
    </div>
  </div>
);

export default DeveloperWorkspaceVisual;
