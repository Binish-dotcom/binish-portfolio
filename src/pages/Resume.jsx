import { Printer, Mail, Phone, MapPin } from 'lucide-react';
import Reveal from '../components/Reveal';
import usePageTitle from '../hooks/usePageTitle';

const Resume = () => {
  usePageTitle('Resume');

  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex items-center justify-between mb-6 print:hidden">
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-sky-600 mb-1">Resume</h2>
            <h3 className="text-2xl font-bold text-navy-900">Official CV</h3>
          </div>
          <button
            onClick={() => window.print()}
            className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold flex items-center gap-2 transition-colors"
          >
            <Printer size={16} /> Print / Save as PDF
          </button>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl light-card border border-navy-900/10 p-6 sm:p-8 space-y-6">

            <div className="border-b border-navy-900/10 pb-4 space-y-2">
              <h3 className="text-3xl font-extrabold text-navy-900">BINISH FATIMA</h3>
              <p className="text-sky-600 font-bold text-sm">Full Stack MERN Developer</p>
              <div className="flex flex-wrap gap-4 text-xs text-navy-900/50 pt-1">
                <span className="flex items-center gap-1"><MapPin size={14} /> Lahore, Pakistan</span>
                <span className="flex items-center gap-1"><Phone size={14} /> +92 325 7590404</span>
                <span className="flex items-center gap-1"><Mail size={14} /> binishf307@gmail.com</span>
              </div>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-600">Professional Summary</h4>
              <p className="text-xs text-navy-900/70 leading-relaxed">
                Passionate Full Stack MERN Developer and BS Computer Science student with 1+ years of hands-on experience building scalable, production-ready web applications. Experienced in developing responsive user interfaces with React.js and robust backend systems using Node.js, Express.js, and MongoDB. Skilled in RESTful APIs, JWT auth, Socket.io, and AI-assisted development tools (Claude, ChatGPT, Copilot, Cursor).
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-600">Technical Skills</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2 rounded bg-white border border-navy-900/10"><strong>Front-End:</strong> HTML5, CSS3, JS (ES6+), React.js, Redux Toolkit, Tailwind CSS, Bootstrap</div>
                <div className="p-2 rounded bg-white border border-navy-900/10"><strong>Back-End:</strong> Node.js, Express.js, RESTful APIs, JWT Auth, Bcrypt, Middleware, MVC</div>
                <div className="p-2 rounded bg-white border border-navy-900/10"><strong>Databases:</strong> MongoDB, Mongoose ODM, MySQL</div>
                <div className="p-2 rounded bg-white border border-navy-900/10"><strong>Tools & AI:</strong> Git, Postman, Multer, Nodemailer, Cloudinary, Socket.io, Claude, Cursor</div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-600">Experience</h4>
              <div className="p-3 rounded-xl bg-white border border-navy-900/10 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-navy-900 flex-wrap gap-1">
                  <span>Web Development Trainee — Qalam Training Program</span>
                  <span className="text-navy-900/50 font-normal">Feb 2026 – Present</span>
                </div>
                <p className="text-navy-900/70">Designed production-grade RESTful APIs, React UI components with Tailwind CSS, JWT authentication, and MongoDB optimizations.</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-widest text-sky-600">Education</h4>
              <div className="p-3 rounded-xl bg-white border border-navy-900/10 space-y-1 text-xs">
                <div className="flex justify-between font-bold text-navy-900 flex-wrap gap-1">
                  <span>Bachelor of Science in Computer Science (BSCS)</span>
                  <span className="text-navy-900/50 font-normal">2023 – Present</span>
                </div>
                <p className="text-navy-900/50">Government College University Faisalabad (GCUF)</p>
              </div>
            </div>

          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Resume;
