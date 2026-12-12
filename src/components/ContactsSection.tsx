import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Check, Circle, Copy, ExternalLink, Mail, MapPin, Phone, X } from 'lucide-react';
import { playerProfile, type SectionId } from '../data/portfolioData';
import { saoAudio } from '../audio/saoAudio';

interface ContactsSectionProps {
  onNavigate: (section: SectionId) => void;
}

export function ContactsSection({ onNavigate }: ContactsSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      saoAudio.playConfirm();
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleReset = () => {
    saoAudio.playClose();
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setStatus('idle');
    setStatusMsg('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setStatusMsg('Please fill out Name, Return Address, and Message.');
      return;
    }

    const web3Key = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    if (web3Key) {
      setStatus('sending');
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: web3Key,
            name,
            email,
            subject: subject || 'SAO Portfolio Mail Box',
            message,
          }),
        });
        if (!res.ok) throw new Error('Relay error');
        saoAudio.playConfirm();
        setStatus('sent');
        setStatusMsg('Message transmitted successfully!');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatus('error');
        setStatusMsg('Transmission failed. Try direct email below.');
      }
      return;
    }

    const mailSubject = encodeURIComponent(subject || `Message from ${name}`);
    const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:${playerProfile.email}?subject=${mailSubject}&body=${mailBody}`;
    saoAudio.playConfirm();
    setStatus('sent');
    setStatusMsg('Mail client opened with your pre-filled SAO Message.');
  };

  return (
    <div className="relative z-20 flex h-screen w-screen items-center justify-center pt-20 pb-8 px-4 md:px-10 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.32 }}
        className="w-full max-w-4xl space-y-4"
      >
        {/* Authentic SAO Bowtie "Mail Box | To Ali Lala" Header Banner */}
        <div className="flex items-center justify-center">
          <div className="sao-window flex items-center divide-x divide-slate-300 rounded-sm px-6 py-2 shadow-lg">
            <span className="pr-5 font-sao text-xl font-bold tracking-wide text-slate-800">
              Mail Box
            </span>
            <span className="pl-5 font-sao text-xl font-bold tracking-wide text-amber-600">
              To {playerProfile.shortName}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Direct Comms Window */}
          <div className="md:col-span-5 sao-window rounded-sm flex flex-col justify-between overflow-hidden">
            <div>
              <div className="px-5 py-3 text-center border-b border-slate-300/80">
                <h2 className="font-sao text-xl font-bold tracking-wide text-slate-800">
                  Direct Address
                </h2>
              </div>
              <div className="p-5 space-y-3 text-xs text-slate-700">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Open to internships, collaborative engineering builds, and entry-level software &
                  systems developer roles.
                </p>

                <div className="rounded bg-slate-200/75 border border-slate-300 p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Mail className="h-4 w-4 text-sky-700 shrink-0" />
                    <span className="font-mono truncate text-slate-800">{playerProfile.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(playerProfile.email, 'email')}
                    className="shrink-0 rounded bg-white px-2.5 py-1 font-sao text-xs font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition flex items-center gap-1"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded bg-slate-200/75 border border-slate-300 p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Phone className="h-4 w-4 text-amber-600 shrink-0" />
                    <span className="font-mono truncate text-slate-800">{playerProfile.phone}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(playerProfile.phone, 'phone')}
                    className="shrink-0 rounded bg-white px-2.5 py-1 font-sao text-xs font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition flex items-center gap-1"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-600" />
                        <span>COPIED</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>COPY</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="rounded bg-slate-100 border border-slate-300/70 p-3 flex items-center gap-2 text-slate-700">
                  <MapPin className="h-4 w-4 text-sky-700 shrink-0" />
                  <span>{playerProfile.location}</span>
                </div>
              </div>
            </div>

            <div className="sao-window-drawer px-5 py-3 flex items-center justify-between gap-3">
              <a
                href={`mailto:${playerProfile.email}`}
                className="flex-1 text-center rounded-sm bg-white py-1.5 font-sao text-sm font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition"
              >
                OPEN MAIL
              </a>
              <a
                href={playerProfile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-1 rounded-sm bg-white py-1.5 font-sao text-sm font-bold text-slate-800 shadow-sm hover:bg-[#eaa424] hover:text-white transition"
              >
                <span>GITHUB</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* SAO "Message" Dialog with Blue (O) Confirm & Red (X) Cancel buttons */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 sao-window rounded-sm flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="px-5 py-3 text-center border-b border-slate-300/80">
                <h2 className="font-sao text-xl font-bold tracking-wide text-slate-800">Message</h2>
              </div>

              <div className="p-5 space-y-3 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name *"
                    className="rounded border border-slate-300 bg-white/90 px-3 py-2 text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email *"
                    className="rounded border border-slate-300 bg-white/90 px-3 py-2 text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject (e.g., Internship / Collaboration)"
                  className="w-full rounded border border-slate-300 bg-white/90 px-3 py-2 text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none"
                />

                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded border border-slate-300 bg-white/90 px-3 py-2 text-slate-800 placeholder-slate-400 focus:border-amber-500 focus:outline-none resize-none"
                />

                {statusMsg && (
                  <div
                    className={`rounded px-3 py-2 font-mono text-xs ${
                      status === 'error'
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    }`}
                  >
                    {statusMsg}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom SAO (O) Send & (X) Clear/Back Bar */}
            <div className="sao-window-drawer px-6 py-3 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  saoAudio.playClose();
                  onNavigate('home');
                }}
                className="font-sao text-sm font-bold tracking-wider text-slate-600 hover:text-slate-900"
              >
                ← BACK TO STATUS
              </button>

              <div className="flex items-center gap-6">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  title="Send Message (Confirm)"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-sky-600 text-white shadow-md hover:bg-sky-500 hover:scale-105 transition disabled:opacity-60"
                >
                  <Circle className="h-5 w-5 stroke-[2.6]" />
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Clear Message"
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-rose-600 text-white shadow-md hover:bg-rose-500 hover:scale-105 transition"
                >
                  <X className="h-5 w-5 stroke-[2.6]" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
