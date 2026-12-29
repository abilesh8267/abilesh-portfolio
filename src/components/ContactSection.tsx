import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setFeedback(`Copy failed — please copy manually: ${PORTFOLIO_PROFILE.email}`);
    }
  };

  const handleComposeMailto = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${name.trim() || 'Visitor'}`
    );
    const bodyLines = [
      message.trim(),
      '',
      `From: ${name.trim() || 'Visitor'}`,
      ...(senderEmail.trim() ? [`Reply-to: ${senderEmail.trim()}`] : []),
    ];
    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:${PORTFOLIO_PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback(
      'Your email application has been opened with a pre-filled draft. Replace the placeholder email in src/data/portfolio.ts before publishing.'
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="w-full bg-[#F8F7FB] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#6D28D9] tabular-nums">08.</p>
            <h2
              id="contact-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
            >
              Get in Touch
            </h2>
            <p className="mt-4 max-w-md text-[0.98rem] leading-[1.7] text-[#564E6B]">
              Open to conversations about internships, collaborative projects, and entry-level
              software or AI &amp; data science opportunities.
            </p>

            <div className="mt-9 space-y-4 border-t border-[#E6E0F0] pt-8">
              {/* Placeholder Email Row */}
              <div className="flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="group inline-flex min-w-0 items-center gap-3 text-sm font-medium text-[#171324] transition-colors hover:text-[#6D28D9]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9] shadow-[0_4px_14px_-4px_rgba(46,16,101,0.1)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate">{PORTFOLIO_PROFILE.email}</span>
                    {PORTFOLIO_PROFILE.emailIsPlaceholder && (
                      <span className="block text-xs font-normal text-[#726A87]">
                        Placeholder email — update when supplied
                      </span>
                    )}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-[#564E6B] shadow-[0_2px_8px_rgba(46,16,101,0.06)] transition-colors hover:text-[#4C1D95]"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-[#5B21B6]" aria-hidden="true" />
                  ) : (
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl py-1 text-sm font-medium text-[#171324] transition-colors hover:text-[#6D28D9]"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9] shadow-[0_4px_14px_-4px_rgba(46,16,101,0.1)]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate">{PORTFOLIO_PROFILE.githubHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#726A87]" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-xl py-1 text-sm font-medium text-[#171324] transition-colors hover:text-[#6D28D9]"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6D28D9] shadow-[0_4px_14px_-4px_rgba(46,16,101,0.1)]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="truncate">{PORTFOLIO_PROFILE.linkedinHandle}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#726A87]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Client-Side Mail Draft Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMailto}
              className="rounded-2xl bg-white p-7 shadow-[0_18px_46px_-24px_rgba(46,16,101,0.14)] sm:p-9"
            >
              <h3 className="font-display text-xl font-medium text-[#171324]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#726A87]">
                Composes an email draft directly in your default mail client.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#433C56]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Kumar"
                    className="mt-2 block w-full rounded-lg border border-[#E6E0F0] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171324] placeholder:text-[#9A93AE] transition-colors focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#433C56]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="mt-2 block w-full rounded-lg border border-[#E6E0F0] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171324] placeholder:text-[#9A93AE] transition-colors focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#433C56]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a quick note about your project, role, or question..."
                  className="mt-2 block w-full resize-none rounded-lg border border-[#E6E0F0] bg-[#FAF9FD] px-4 py-3 text-sm text-[#171324] placeholder:text-[#9A93AE] transition-colors focus:border-[#6D28D9] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(91,33,182,0.18)] transition-colors hover:bg-[#4C1D95]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open Email Draft</span>
                </button>

                {copied && (
                  <p role="status" className="text-xs font-medium text-[#5B21B6]">
                    Email copied to clipboard.
                  </p>
                )}
              </div>

              {feedback && (
                <p
                  role="status"
                  className="mt-4 rounded-lg bg-[#F3EFFB] px-4 py-3 text-xs leading-relaxed text-[#4C1D95]"
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
