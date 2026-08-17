import { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, ExternalLink, CheckCircle } from 'lucide-react';
import { Github } from '../components/Icons';
import Reveal from '../components/Reveal';
import { projectsData } from '../data/projectsData';
import usePageTitle from '../hooks/usePageTitle';

const tabs = [
  { id: 'overview', label: '📌 Overview & Features' },
  { id: 'api', label: '⚡ API Endpoints' },
  { id: 'database', label: '🗄️ MongoDB Schema' },
  { id: 'architecture', label: '🏗️ Architecture Specs' },
];

const ProjectDetail = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');

  const index = projectsData.findIndex((p) => p.id === id);
  const project = index !== -1 ? projectsData[index] : null;

  usePageTitle(project ? project.title : 'Project Not Found');

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const prevProject = projectsData[(index - 1 + projectsData.length) % projectsData.length];
  const nextProject = projectsData[(index + 1) % projectsData.length];

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Breadcrumb */}
        <Reveal>
          <div className="flex items-center gap-2 text-xs text-navy-900/50">
            <Link to="/projects" className="hover:text-sky-600 transition-colors">Projects</Link>
            <ChevronRight size={12} />
            <span className="text-navy-900/70 truncate">{project.title}</span>
          </div>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05} className="space-y-3">
          <span className="px-3 py-1 rounded-full bg-sky-500/10 text-sky-600 text-xs font-semibold inline-block">
            {project.category} Case Study
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900">{project.title}</h1>
        </Reveal>

        {/* Image */}
        <Reveal delay={0.1}>
          <div className="rounded-2xl overflow-hidden border border-navy-900/10 h-64 sm:h-80 bg-white">
            <img
              src={project.image}
              alt={project.title}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80';
              }}
              className="w-full h-full object-cover"
            />
          </div>
        </Reveal>

        {/* Tabs */}
        <Reveal delay={0.15}>
          <div className="flex items-center gap-2 border-b border-navy-900/10 pb-3 overflow-x-auto text-xs font-bold">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg transition-all shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-sky-500 text-white font-bold'
                    : 'bg-white text-navy-900/50 hover:text-navy-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Tab content */}
        <Reveal delay={0.2}>
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="space-y-2 bg-paper p-4 rounded-xl border border-navy-900/10">
                <h4 className="text-xs font-bold text-sky-600 uppercase tracking-widest">Project Overview</h4>
                <p className="text-navy-900/70 text-sm leading-relaxed">{project.overview}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/20 space-y-1">
                  <h5 className="text-sm font-bold text-red-600">The Challenge</h5>
                  <p className="text-navy-900/70 text-xs leading-relaxed">{project.problem}</p>
                </div>
                <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/20 space-y-1">
                  <h5 className="text-sm font-bold text-emerald-600">The Solution</h5>
                  <p className="text-navy-900/70 text-xs leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-navy-900">Key Implementation Features:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {project.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-navy-900/70 p-2 rounded bg-paper border border-navy-900/10">
                      <CheckCircle size={14} className="text-sky-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-paper text-[11px] text-navy-900/70 border border-navy-900/15">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-sky-600 uppercase tracking-widest">Defined REST API Endpoints</h4>
              <div className="space-y-2 font-mono">
                {project.apiEndpoints?.map((ep, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white border border-navy-900/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded font-bold ${
                        ep.method === 'POST' ? 'bg-indigo-500/20 text-indigo-600' : 'bg-emerald-500/20 text-emerald-600'
                      }`}>
                        {ep.method}
                      </span>
                      <span className="text-navy-900 font-semibold">{ep.route}</span>
                    </div>
                    <span className="text-navy-900/50 text-[11px] font-sans">{ep.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'database' && (
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Mongoose Data Model</h4>
              <pre className="p-4 rounded-xl bg-white border border-navy-900/10 text-xs font-mono text-emerald-700 overflow-x-auto leading-relaxed">
                {project.mongooseSchema}
              </pre>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-white border border-navy-900/10 space-y-1">
                <div className="font-bold text-sky-600">Frontend Layer</div>
                <div className="text-navy-900/50">{project.frontendArch}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-navy-900/10 space-y-1">
                <div className="font-bold text-indigo-600">Backend API Layer</div>
                <div className="text-navy-900/50">{project.backendArch}</div>
              </div>
              <div className="p-4 rounded-xl bg-white border border-navy-900/10 space-y-1">
                <div className="font-bold text-emerald-600">Database Layer</div>
                <div className="text-navy-900/50">{project.databaseArch}</div>
              </div>
            </div>
          )}
        </Reveal>

        {/* Actions */}
        <Reveal delay={0.25} className="flex items-center justify-end gap-3 pt-4 border-t border-navy-900/10">
          <a href={project.github} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-paper hover:bg-navy-800 text-navy-900 text-xs font-semibold flex items-center gap-2">
            <Github size={16} /> Repository
          </a>
          <a href={project.liveDemo} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold flex items-center gap-2">
            <ExternalLink size={16} /> Live Application
          </a>
        </Reveal>

        {/* Prev / Next project navigation */}
        <Reveal delay={0.3}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-navy-900/10">
            <Link
              to={`/projects/${prevProject.id}`}
              className="p-4 rounded-xl bg-paper border border-navy-900/10 hover:border-sky-500/40 transition-colors flex items-center gap-3 group"
            >
              <ChevronLeft size={18} className="text-sky-600 shrink-0" />
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-navy-900/40">Previous</div>
                <div className="text-sm font-semibold text-navy-900 truncate group-hover:text-sky-600 transition-colors">{prevProject.title}</div>
              </div>
            </Link>
            <Link
              to={`/projects/${nextProject.id}`}
              className="p-4 rounded-xl bg-paper border border-navy-900/10 hover:border-sky-500/40 transition-colors flex items-center gap-3 justify-end text-right group"
            >
              <div className="min-w-0">
                <div className="text-[10px] uppercase tracking-widest text-navy-900/40">Next</div>
                <div className="text-sm font-semibold text-navy-900 truncate group-hover:text-sky-600 transition-colors">{nextProject.title}</div>
              </div>
              <ChevronRight size={18} className="text-sky-600 shrink-0" />
            </Link>
          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default ProjectDetail;
