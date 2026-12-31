import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MessageCircle, Send, X } from 'lucide-react';
import { HERO_DARK_PILL_CLASS } from './ContactButton';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CONTACT_EMAIL = 'anand@7venx.com';
const WHATSAPP_NUMBER = '+917479933375';
const WHATSAPP_URL = 'https://wa.me/917479933375';

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'whatsapp' | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleCopy = async (value: string, field: 'email' | 'whatsapp') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    const subject = encodeURIComponent(`Video Editing Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nProject Details:\n${trimmedMessage}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-[28px] border border-black/[0.08] bg-[#FFFFFF] p-6 sm:p-8 text-[#111111] shadow-[0_30px_80px_rgba(0,0,0,0.18)]"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#71717A] mb-1">
                  Start a project
                </p>
                <h3
                  id="contact-modal-title"
                  className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] leading-none text-[#111111]"
                >
                  Let&apos;s <span className="font-semibold text-[#6B7280]">cut.</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="rounded-full border border-black/[0.1] bg-[#F7F7F4] p-2.5 text-[#52525B] hover:text-[#111111] hover:border-black/25 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2.5 mb-6">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.07] bg-[#F7F7F4] px-4 py-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="flex items-center gap-3 min-w-0 hover:opacity-75 transition-opacity"
                >
                  <Mail className="w-4 h-4 text-[#111111] shrink-0" />
                  <span className="font-sans text-sm text-[#111111] truncate">{CONTACT_EMAIL}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                  className="flex items-center gap-1.5 font-sans text-xs font-medium text-[#52525B] hover:text-[#111111] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#111111]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/[0.07] bg-[#F7F7F4] px-4 py-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 min-w-0 hover:opacity-75 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4 text-[#111111] shrink-0" />
                  <span className="font-sans text-sm text-[#111111] truncate">
                    WhatsApp · {WHATSAPP_NUMBER}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(WHATSAPP_NUMBER, 'whatsapp')}
                  className="flex items-center gap-1.5 font-sans text-xs font-medium text-[#52525B] hover:text-[#111111] transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'whatsapp' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#111111]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {submitted ? (
              <div className="py-10 text-center">
                <p className="font-heading font-bold uppercase tracking-tight text-2xl text-[#111111] mb-2">
                  Draft <span className="font-semibold text-[#6B7280]">ready.</span>
                </p>
                <p className="font-sans text-sm text-[#6B7280]">
                  Opening your email app addressed to {CONTACT_EMAIL}.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F7F7F4] px-4 py-3 font-sans text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#111111] focus:outline-none transition-colors"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F7F7F4] px-4 py-3 font-sans text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#111111] focus:outline-none transition-colors"
                />
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your video project (Reels, YouTube, Commercial, timeline)..."
                  className="w-full rounded-2xl border border-black/[0.1] bg-[#F7F7F4] px-4 py-3 font-sans text-sm text-[#111111] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#111111] focus:outline-none resize-none transition-colors"
                />
                <button type="submit" className={`mt-2 w-full ${HERO_DARK_PILL_CLASS}`}>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
