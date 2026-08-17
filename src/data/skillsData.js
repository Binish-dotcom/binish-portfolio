import {
  Atom, Boxes, Palette, Server, ShieldCheck, Radio,
  Database, Cloud, MailCheck, Sparkles,
} from 'lucide-react';

export const techStackCategorized = [
  { category: 'Frontend', name: 'React.js', level: 'Advanced', desc: 'Component architecture, Hooks, Context', icon: Atom },
  { category: 'Frontend', name: 'Redux Toolkit', level: 'Advanced', desc: 'Global state slices, AsyncThunk', icon: Boxes },
  { category: 'Frontend', name: 'Tailwind CSS', level: 'Expert', desc: 'Glassmorphism UI, Responsive design', icon: Palette },
  { category: 'Backend', name: 'Node.js & Express.js', level: 'Advanced', desc: 'REST APIs, Middleware, MVC Architecture', icon: Server },
  { category: 'Backend', name: 'JWT & Bcrypt Auth', level: 'Expert', desc: 'Role authorization, Password hashing', icon: ShieldCheck },
  { category: 'Backend', name: 'Socket.io', level: 'Intermediate', desc: 'Real-time WebSocket events', icon: Radio },
  { category: 'Database', name: 'MongoDB & Mongoose', level: 'Advanced', desc: 'Schema design, ODM aggregation', icon: Database },
  { category: 'Database', name: 'MySQL', level: 'Intermediate', desc: 'Relational data modeling', icon: Database },
  { category: 'Tools', name: 'Cloudinary & Multer', level: 'Advanced', desc: 'Media uploads & CDN', icon: Cloud },
  { category: 'Tools', name: 'Nodemailer', level: 'Intermediate', desc: 'Automated email alerts', icon: MailCheck },
  { category: 'AI Tools', name: 'Claude, ChatGPT, Copilot, Cursor', level: 'Expert', desc: 'AI-assisted rapid prototyping & code quality', icon: Sparkles },
];

export const levelToPercent = { Expert: 95, Advanced: 82, Intermediate: 62 };
