import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, FileText, ArrowRight, ExternalLink, Code2,
  ChevronRight, Copy, Check, CheckCircle, Laptop,
  Briefcase, GraduationCap, Download,
} from 'lucide-react';
import { Github, Linkedin } from '../components/Icons';
import Reveal from '../components/Reveal';
import DeveloperWorkspaceVisual from '../components/DeveloperWorkspaceVisual';
import RotatingRole from '../components/RotatingRole';
import ChevronField from '../components/ChevronField';
import ContactForm, { ContactInfoCards } from '../components/ContactForm';
import { projectsData } from '../data/projectsData';
import { techStackCategorized, levelToPercent } from '../data/skillsData';
import { timeline } from '../data/timelineData';
import { profile, stats, whyHireMe, cliData } from '../data/siteData';
import usePageTitle from '../hooks/usePageTitle';
import useHashScroll from '../hooks/useHashScroll';

const Home = () => {
  usePageTitle(null);
  useHashScroll();

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalLogs, setTerminalLogs] = useState(cliData.intro);
  const [activeSkillCategory, setActiveSkillCategory] = useState('All');

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;
    const cmd = terminalInput.trim().toLowerCase();
    let responseText = cliData.responses[cmd];

    if (cmd === 'clear') {
      setTerminalLogs([]);
      setTerminalInput('');
      return;
    }
    if (!responseText) {
      responseText = `Command not recognized: "${cmd}". Type "help" for available commands.`;
    }

    setTerminalLogs((prev) => [
      ...prev,
      { type: 'user', text: `$ ${terminalInput}` },
      { type: 'system', text: responseText },
    ]);
    setTerminalInput('');
  };

  const workItems = timeline.filter((t) => t.type === 'work');
  const educationItems = timeline.filter((t) => t.type === 'education');

  const filteredSkills =
    activeSkillCategory === 'All'
      ? techStackCategorized
      : techStackCategorized.filter((item) => item.category === activeSkillCategory);

  return (
    <>
      {/* ============ HOME / HERO ============ */}
      <section id="home" className="relative overflow-hidden bg-navy-900 py-20 lg:py-28">
        <ChevronField side="left" className="absolute inset-y-0 left-0 w-1/2 h-full opacity-70" />
        <ChevronField side="right" className="absolute inset-y-0 right-0 w-1/2 h-full opacity-70" />
        <div className="absolute top-1/4 left-10 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl -z-0 pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl -z-0 pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/10 text-sky-300 text-xs font-semibold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>{profile.location} • {profile.availability}</span>
              </div>

              <div className="space-y-2">
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                  Hi, I'm <span className="bg-gradient-to-r from-sky-300 via-sky-200 to-indigo-300 bg-clip-text text-transparent">{profile.name}</span>
                </h1>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-200">
                  <RotatingRole
                    className="bg-gradient-to-r from-sky-300 to-indigo-300 bg-clip-text text-transparent"
                    roles={profile.roles}
                  />
                </h2>
              </div>

              <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
                {profile.heroSummary}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="#projects"
                  className="px-6 py-3.5 rounded-xl bg-sky-500 text-navy-900 font-bold text-sm hover:bg-sky-400 transition-colors flex items-center gap-2 shadow-lg shadow-sky-500/20"
                >
                  View My Projects <ArrowRight size={18} />
                </Link>
                <Link
                  to="/resume"
                  className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/15 hover:border-white/30 font-semibold text-sm transition-all text-slate-100 flex items-center gap-2"
                >
                  <FileText size={18} className="text-sky-300" /> View &amp; Download CV
                </Link>
                <button
                  onClick={copyEmailToClipboard}
                  className="px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 text-sm font-medium flex items-center gap-2 transition-colors"
                >
                  {copiedEmail ? <Check size={18} className="text-emerald-400" /> : <Copy size={18} />}
                  {copiedEmail ? 'Email Copied!' : profile.email}
                </button>
              </div>

              <div className="flex items-center gap-5 pt-4">
                <span className="text-xs text-slate-400 uppercase tracking-widest font-semibold">Connect:</span>
                <a href={profile.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all">
                  <Github size={20} />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all">
                  <Linkedin size={20} />
                </a>
                <a href={`mailto:${profile.email}`} className="p-2.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-white/25 transition-all">
                  <Mail size={20} />
                </a>
              </div>

              <Link
                to="/playground"
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-300 transition-colors pt-1"
              >
                Try the interactive API Playground <ChevronRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <DeveloperWorkspaceVisual />

                <div className="mt-4 rounded-2xl glass-panel border border-white/10 p-4 font-mono text-xs">
                  <div className="flex items-center gap-1.5 pb-3 border-b border-white/10 mb-3">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                    <span className="ml-2 text-slate-400 flex items-center gap-1"><Code2 size={12} /> binish-cli</span>
                  </div>

                  <div className="h-20 overflow-y-auto space-y-1 text-slate-400 text-[11px]">
                    {terminalLogs.slice(-3).map((log, idx) => (
                      <div key={idx}>{log.text}</div>
                    ))}
                  </div>

                  <form onSubmit={handleTerminalSubmit} className="flex items-center gap-2 pt-1">
                    <span className="text-sky-400">$</span>
                    <input
                      type="text"
                      value={terminalInput}
                      onChange={(e) => setTerminalInput(e.target.value)}
                      placeholder="Type 'help' or 'hire_binish'..."
                      className="w-full bg-transparent text-white focus:outline-none text-[11px]"
                    />
                  </form>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* QUICK STATS STRIP */}
      <section className="py-14 bg-white border-b border-navy-900/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <div className="p-6 rounded-2xl light-card text-center space-y-1 h-full">
                  <div className={`text-3xl font-extrabold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs font-semibold text-navy-900">{stat.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ABOUT ============ */}
      <section id="about" className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl mb-12">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">About Me</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">{profile.aboutHeading}</h3>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-5" y={32}>
              <div className="relative rounded-2xl overflow-hidden border border-navy-900/10 shadow-xl group">
                <img
                  src={profile.workspaceImage}
                  alt={`${profile.name} Workspace`}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80';
                  }}
                  className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-navy-900/20" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl glass-panel border border-white/15 space-y-1">
                  <div className="text-xs font-bold text-sky-300 flex items-center gap-1.5">
                    <Laptop size={14} /> {profile.aboutCaption.title}
                  </div>
                  <div className="text-[11px] text-slate-200">
                    {profile.aboutCaption.subtitle}
                  </div>
                </div>
              </div>
              <Link
                to="/resume"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-navy-900 text-white font-bold text-sm hover:bg-navy-800 transition-colors"
              >
                <Download size={16} /> Download CV
              </Link>
            </Reveal>

            <Reveal className="lg:col-span-7 space-y-5 text-navy-900/80 leading-relaxed text-base" delay={0.1}>
              {profile.aboutParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}

              <div className="pt-2 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-semibold text-navy-800">
                {profile.aboutBadges.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded-lg light-card">
                    <CheckCircle size={14} className="text-sky-500" /> {skill}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* WHY HIRE ME */}
          <div className="mt-16">
            <Reveal className="text-center max-w-2xl mx-auto mb-10">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">Why Work With Me</h4>
              <h5 className="text-2xl sm:text-3xl font-bold text-navy-900">A Developer Who Ships Production-Ready Code</h5>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {whyHireMe.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.1}>
                  <div className="p-6 rounded-2xl light-card h-full space-y-2">
                    <CheckCircle size={20} className="text-sky-500" />
                    <h6 className="text-sm font-bold text-navy-900">{item.title}</h6>
                    <p className="text-xs text-navy-900/60 leading-relaxed">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROJECTS ============ */}
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">Portfolio Showcase</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">My Projects</h3>
            <p className="text-navy-900/60 text-sm mt-3">Open a "Case Study" to inspect live API routes, database schemas, and problem-solving breakdowns.</p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projectsData.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.1} y={32}>
                <div className="rounded-2xl light-card overflow-hidden flex flex-col h-full group transition-all duration-300">
                  {/* Browser-window style mockup frame, inspired by the reference project cards */}
                  <div className="relative overflow-hidden bg-navy-900">
                    <div className="flex items-center gap-1.5 px-3 py-2 bg-navy-950/80 border-b border-white/10">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                      <span className="ml-2 text-[10px] text-slate-400 font-mono truncate">{project.title.split('—')[0].trim().toLowerCase().replace(/\s+/g, '-')}</span>
                    </div>
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80';
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy-950/90 text-sky-300 text-xs font-semibold border border-white/10">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold text-navy-900 group-hover:text-sky-600 transition-colors">
                        {project.title}
                      </h4>
                      <p className="text-navy-900/60 text-xs leading-relaxed line-clamp-3">
                        {project.shortDesc}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-paper text-[11px] text-navy-800 border border-navy-900/10">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-navy-900/10 flex items-center justify-between gap-2">
                      <Link
                        to={`/projects/${project.id}`}
                        className="px-3 py-2 rounded-lg bg-sky-500/10 text-sky-600 hover:bg-sky-500 hover:text-white text-xs font-bold transition-all flex items-center gap-1"
                      >
                        Case Study <ChevronRight size={14} />
                      </Link>
                      <div className="flex items-center gap-2">
                        <a href={project.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-paper text-navy-800 hover:bg-navy-900 hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors">
                          <Github size={14} />
                        </a>
                        <a href={project.liveDemo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-paper text-navy-800 hover:bg-navy-900 hover:text-white text-xs font-semibold flex items-center gap-1 transition-colors">
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SKILLS ============ */}
      <section id="skills" className="py-20 bg-paper">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">Technology Stack</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">Skills</h3>
            <p className="text-navy-900/60 text-sm mt-3">Filter technologies by architectural layer.</p>
          </Reveal>

          <div className="flex justify-center gap-2 mb-10 flex-wrap">
            {['All', 'Frontend', 'Backend', 'Database', 'Tools', 'AI Tools'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveSkillCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeSkillCategory === cat
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                    : 'bg-white border border-navy-900/10 text-navy-900/60 hover:text-navy-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill) => {
                const Icon = skill.icon;
                const percent = levelToPercent[skill.level] ?? 70;
                return (
                  <motion.div
                    layout
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="p-5 rounded-2xl light-card hover:-translate-y-1 transition-all space-y-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-paper border border-navy-900/10 text-sky-600 shrink-0">
                        <Icon size={20} />
                      </div>
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-navy-900">{skill.name}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-paper text-navy-900/50 font-mono">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-navy-900/50 text-xs leading-relaxed">{skill.desc}</p>
                      </div>
                    </div>

                    <div className="h-1.5 rounded-full bg-paper overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${percent}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-500 to-navy-700"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section id="experience" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">Work History</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">Experience</h3>
          </Reveal>

          <div className="relative pl-8 sm:pl-10">
            <div className="absolute top-2 bottom-2 left-[11px] sm:left-[15px] w-[2px] bg-gradient-to-b from-sky-500 via-navy-900/20 to-transparent" />
            <div className="space-y-10">
              {workItems.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.1} y={20}>
                  <div className="relative">
                    <div className="absolute -left-8 sm:-left-10 top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-sky-500 flex items-center justify-center text-sky-500 shadow-lg shadow-sky-500/10">
                      <Briefcase size={14} />
                    </div>
                    <div className="p-6 rounded-2xl light-card space-y-3">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h4 className="text-lg font-bold text-navy-900">{item.title}</h4>
                          <div className="text-xs text-sky-600 font-medium">{item.org}</div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-paper border border-navy-900/10 text-navy-900/60 text-xs font-mono shrink-0">
                          {item.duration}
                        </span>
                      </div>
                      <ul className="text-xs text-navy-900/70 space-y-2 pt-2 list-disc list-inside leading-relaxed">
                        {item.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                      {item.tech.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {item.tech.map((t, i) => (
                            <span key={i} className="px-2 py-0.5 rounded bg-paper text-[11px] text-navy-800 border border-navy-900/10">
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ EDUCATION ============ */}
      <section id="education" className="py-20 bg-paper">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-14">
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 section-eyebrow mb-2">Academic Background</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">Education</h3>
          </Reveal>

          <div className="relative pl-8 sm:pl-10">
            <div className="absolute top-2 bottom-2 left-[11px] sm:left-[15px] w-[2px] bg-gradient-to-b from-sky-500 via-navy-900/20 to-transparent" />
            <div className="space-y-10">
              {educationItems.map((item, idx) => (
                <Reveal key={idx} delay={idx * 0.1} y={20}>
                  <div className="relative">
                    <div className="absolute -left-8 sm:-left-10 top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white border-2 border-sky-500 flex items-center justify-center text-sky-500 shadow-lg shadow-sky-500/10">
                      <GraduationCap size={14} />
                    </div>
                    <div className="p-6 rounded-2xl light-card space-y-3">
                      <div className="flex justify-between items-start flex-wrap gap-2">
                        <div>
                          <h4 className="text-lg font-bold text-navy-900">{item.title}</h4>
                          <div className="text-xs text-sky-600 font-medium">{item.org}</div>
                        </div>
                        <span className="px-3 py-1 rounded-full bg-white border border-navy-900/10 text-navy-900/60 text-xs font-mono shrink-0">
                          {item.duration}
                        </span>
                      </div>
                      <ul className="text-xs text-navy-900/70 space-y-2 pt-2 list-disc list-inside leading-relaxed">
                        {item.points.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="py-20 bg-navy-900 relative overflow-hidden">
        <ChevronField side="left" className="absolute inset-y-0 left-0 w-1/3 h-full opacity-30" />
        <ChevronField side="right" className="absolute inset-y-0 right-0 w-1/3 h-full opacity-30" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <Reveal className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-widest text-sky-300 section-eyebrow mb-2">Get In Touch</h2>
                <h3 className="text-3xl sm:text-4xl font-bold text-white">Let's Build Something Great Together</h3>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Looking for a Full Stack MERN Developer to build a modern web application or contribute to your engineering team? Feel free to contact me.
              </p>
              <ContactInfoCards variant="dark" />
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.1}>
              <ContactForm variant="dark" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
