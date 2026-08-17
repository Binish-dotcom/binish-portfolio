import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { profile } from '../data/siteData';

const ContactForm = ({ variant = 'light' }) => {
  const [formStatus, setFormStatus] = useState('idle'); // idle | loading | success | error
  const dark = variant === 'dark';

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('loading');
    const form = e.target;
    const payload = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
      _subject: `New portfolio inquiry from ${form.name.value}`,
    };

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setFormStatus('success');
        form.reset();
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    } finally {
      setTimeout(() => setFormStatus('idle'), 6000);
    }
  };

  const inputClasses = dark
    ? 'w-full px-4 py-3 rounded-xl bg-navy-800 border border-white/10 text-slate-100 text-sm focus:outline-none focus:border-sky-400 transition-colors placeholder:text-slate-500'
    : 'w-full px-4 py-3 rounded-xl bg-paper border border-navy-900/10 text-navy-900 text-sm focus:outline-none focus:border-sky-500 transition-colors placeholder:text-navy-900/40';

  const labelClasses = dark ? 'text-xs font-medium text-slate-300' : 'text-xs font-medium text-navy-800';

  return (
    <form
      onSubmit={handleContactSubmit}
      className={`p-8 rounded-2xl space-y-4 ${dark ? 'glass-card border border-white/10' : 'light-card'}`}
    >
      <AnimatePresence>
        {formStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-semibold flex items-center gap-2 overflow-hidden"
          >
            <CheckCircle size={16} /> Thank you! Your message has been sent successfully — I'll get back to you soon.
          </motion.div>
        )}
        {formStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold flex items-center gap-2 overflow-hidden"
          >
            <AlertCircle size={16} /> Something went wrong. Please email me directly at {profile.email}.
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className={labelClasses}>Name</label>
          <input type="text" name="name" required placeholder="Your Name" className={inputClasses} />
        </div>
        <div className="space-y-1">
          <label className={labelClasses}>Email</label>
          <input type="email" name="email" required placeholder="your.email@example.com" className={inputClasses} />
        </div>
      </div>

      <div className="space-y-1">
        <label className={labelClasses}>Subject</label>
        <input type="text" name="subject" required placeholder="Project Inquiry / Job Opportunity" className={inputClasses} />
      </div>

      <div className="space-y-1">
        <label className={labelClasses}>Message</label>
        <textarea name="message" rows={4} required placeholder="Tell me about your project or role..." className={`${inputClasses} resize-none`} />
      </div>

      <button
        type="submit"
        disabled={formStatus === 'loading'}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-sky-500 to-navy-700 text-white font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-sky-500/10 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {formStatus === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Sending...
          </>
        ) : (
          'Send Message'
        )}
      </button>
    </form>
  );
};

export const ContactInfoCards = ({ variant = 'light' }) => {
  const dark = variant === 'dark';
  const wrap = dark
    ? 'flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10'
    : 'flex items-center gap-4 p-4 rounded-xl bg-paper border border-navy-900/10';
  const labelC = dark ? 'text-xs text-slate-400' : 'text-xs text-navy-900/50';
  const valueC = dark ? 'text-sm font-semibold text-white' : 'text-sm font-semibold text-navy-900';

  return (
    <div className="space-y-4">
      <div className={wrap}>
        <div className="p-3 rounded-lg bg-sky-500/10 text-sky-500"><Mail size={20} /></div>
        <div>
          <div className={labelC}>Email Address</div>
          <div className={valueC}>{profile.email}</div>
        </div>
      </div>
      <div className={wrap}>
        <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-500"><Phone size={20} /></div>
        <div>
          <div className={labelC}>Phone Number</div>
          <div className={valueC}>{profile.phone}</div>
        </div>
      </div>
      <div className={wrap}>
        <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-500"><MapPin size={20} /></div>
        <div>
          <div className={labelC}>Location</div>
          <div className={valueC}>{profile.location}</div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
