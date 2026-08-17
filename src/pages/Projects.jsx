import { Link } from 'react-router-dom';
import { ChevronRight, ExternalLink } from 'lucide-react';
import { Github } from '../components/Icons';
import Reveal from '../components/Reveal';
import { projectsData } from '../data/projectsData';
import usePageTitle from '../hooks/usePageTitle';

const Projects = () => {
  usePageTitle('Projects');

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-2">Portfolio Showcase</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-navy-900">All Projects</h3>
          </div>
          <p className="text-navy-900/50 text-sm mt-2 md:mt-0 max-w-md">
            Open a "Case Study" to inspect live API routes, database schemas, and problem-solving breakdowns.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.1} y={32}>
              <div className="rounded-2xl light-card overflow-hidden flex flex-col h-full group hover:border-sky-500/50 transition-all duration-300">
                <div className="relative h-52 overflow-hidden bg-paper">
                  <img
                    src={project.image}
                    alt={project.title}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=1200&q=80';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-navy-900/10 to-transparent" />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-sky-600 text-xs font-semibold border border-navy-900/10">
                    {project.category}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xl font-bold text-navy-900 group-hover:text-sky-600 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-navy-900/50 text-xs leading-relaxed line-clamp-3">
                      {project.shortDesc}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.technologies.slice(0, 5).map((tech, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-paper text-[11px] text-navy-900/70 border border-navy-900/15">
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
                      <a href={project.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-paper text-navy-900/70 hover:text-navy-900 text-xs font-semibold flex items-center gap-1">
                        <Github size={14} /> Code
                      </a>
                      <a href={project.liveDemo} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-paper text-navy-900/70 hover:text-navy-900 text-xs font-semibold flex items-center gap-1">
                        <ExternalLink size={14} /> Demo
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
  );
};

export default Projects;
