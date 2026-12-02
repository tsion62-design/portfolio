import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Send, X } from 'lucide-react';
import { TSION_PROFILE } from '../data/portfolioData';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
    const subject = encodeURIComponent(`Project Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\nReply to: ${email.trim()}`);
    window.location.href = `mailto:${TSION_PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0e0a0b]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.98 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-[#160f11] text-[#eadbc8] border border-[#3a2429] p-6 sm:p-7 shadow-2xl"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#2b1a1f]">
          <h3 id="contact-modal-title" className="font-display text-2xl font-semibold">
            Send a Message
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message dialog"
            className="w-8 h-8 inline-flex items-center justify-center border border-[#3a2429] text-[#eadbc8] hover:bg-[#eadbc8] hover:text-[#0e0a0b] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pt-5 space-y-4">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#0e0a0b] border border-[#322024] text-[#eadbc8] placeholder:text-[#6e5a55] focus:outline-none focus:border-[#d48b94]"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full px-3.5 py-2.5 text-sm bg-[#0e0a0b] border border-[#322024] text-[#eadbc8] placeholder:text-[#6e5a55] focus:outline-none focus:border-[#d48b94]"
          />
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Project details..."
            className="w-full px-3.5 py-2.5 text-sm bg-[#0e0a0b] border border-[#322024] text-[#eadbc8] placeholder:text-[#6e5a55] focus:outline-none focus:border-[#d48b94] resize-none"
          />

          {sent && (
            <p className="font-mono text-xs text-[#d48b94]">
              Opening email client for {TSION_PROFILE.email}
            </p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-mono uppercase tracking-wider bg-[#eadbc8] text-[#0e0a0b] hover:bg-[#9e4250] hover:text-[#eadbc8] transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Send Message
          </button>
        </form>
      </motion.div>
    </div>
  );
}
