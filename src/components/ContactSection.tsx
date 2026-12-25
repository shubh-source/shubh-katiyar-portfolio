import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Copy, Check, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { noirAudio } from '../utils/audio';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'encrypting' | 'sent'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      noirAudio.tick(820);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure in restricted contexts
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    noirAudio.tick(520);
    setStatus('encrypting');

    // No form backend yet: open the visitor's email app with the message filled in.
    const subject = `Portfolio enquiry from ${name.trim()}`;
    const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      setStatus('sent');
      noirAudio.tick(880);
    }, 600);
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t border-white/8 bg-[#050507]/90 px-6 py-28 backdrop-blur-sm md:px-10 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ff2e4c]">
          <span>04</span>
          <span className="h-[1px] w-8 bg-[#ff2e4c]/60" />
          <span>ENCRYPTED CHANNEL</span>
        </div>

        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left editorial callout */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.025em] text-[#f2f0ec] sm:text-6xl">
              Initiate the <br />
              <span className="font-serif font-normal italic text-[#ff2e4c] text-glow-crimson">
                next signal.
              </span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#a0a0ad] sm:text-base">
              Available for selective flagship builds, interactive product
              launches, creative engineering collaborations, and advisory roles.
            </p>

            {/* Copyable email */}
            <div className="mt-10 glass-dossier p-5">
              <div className="font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                DIRECT DISPATCH
              </div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="truncate font-mono text-sm text-[#f2f0ec]">
                  {PROFILE.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex h-9 shrink-0 items-center gap-1.5 border border-white/15 px-3 font-mono text-[10px] tracking-[0.2em] text-[#f2f0ec] transition-colors hover:border-[#ff2e4c] hover:text-[#ff2e4c]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>COPIED</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#09090e]/85 p-6 sm:p-10">
              {status === 'sent' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-14 text-center"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#6ee7f7]/50 bg-[#6ee7f7]/10 text-[#6ee7f7]">
                    <ShieldCheck className="h-7 w-7" />
                  </div>
                  <div className="font-mono text-[11px] tracking-[0.3em] text-[#6ee7f7]">
                    EMAIL DRAFT OPENED
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#f2f0ec]">
                    Almost there, {name.split(' ')[0]}.
                  </h3>
                  <p className="mt-3 max-w-md text-sm text-[#9e9eac]">
                    Your message is ready in your email app. Press send there and
                    it reaches me at{' '}
                    <span className="text-[#f2f0ec]">{PROFILE.email}</span>. If
                    nothing opened, write to that address directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setName('');
                      setEmail('');
                      setMessage('');
                      setStatus('idle');
                    }}
                    className="mt-8 border border-white/20 px-6 py-3 font-mono text-[10px] tracking-[0.24em] text-[#f2f0ec] transition-colors hover:border-[#ff2e4c]"
                  >
                    SEND ANOTHER SIGNAL
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                        IDENTITY / NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ada Lovelace"
                        className="w-full border border-white/12 bg-white/[0.02] px-4 py-3.5 text-sm text-[#f2f0ec] placeholder:text-[#555562] focus:border-[#ff2e4c] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                        RETURN CHANNEL / EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ada@studio.dev"
                        className="w-full border border-white/12 bg-white/[0.02] px-4 py-3.5 text-sm text-[#f2f0ec] placeholder:text-[#555562] focus:border-[#ff2e4c] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block font-mono text-[10px] tracking-[0.26em] text-[#8a8a96]">
                      BRIEFING PAYLOAD
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the project, timeline, or ambition..."
                      className="w-full resize-none border border-white/12 bg-white/[0.02] px-4 py-3.5 text-sm text-[#f2f0ec] placeholder:text-[#555562] focus:border-[#ff2e4c] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'encrypting'}
                    className="group inline-flex w-full items-center justify-center gap-3 border border-[#ff2e4c] bg-[#ff2e4c] px-7 py-4 font-mono text-[11px] font-medium tracking-[0.26em] text-white transition-all hover:bg-[#ff2e4c]/90 disabled:opacity-60 sm:w-auto"
                  >
                    {status === 'encrypting' ? (
                      <>
                        <span className="h-2 w-2 animate-ping rounded-full bg-white" />
                        <span>OPENING EMAIL...</span>
                      </>
                    ) : (
                      <>
                        <span>SEND VIA EMAIL</span>
                        <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
