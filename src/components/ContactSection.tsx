import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  Copy, 
  ExternalLink, 
  MessageSquare, 
  Phone, 
  Clock, 
  Sparkles, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ContactSection: React.FC = () => {
  const { data } = usePortfolio();
  const [copied, setCopied] = useState<boolean>(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(data.profile.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // WhatsApp Link generator
  const whatsappUrl = data.profile.whatsappUrl || 
    (data.profile.whatsappNumber 
      ? `https://wa.me/${data.profile.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi Amit, I saw your portfolio and would like to discuss a project.')}`
      : 'https://wa.me/919090000000?text=Hi%20Amit%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project.');

  // Direct 1-Click Mailto generator
  const mailtoUrl = `mailto:${data.profile.contactEmail}?subject=${encodeURIComponent(formData.subject || 'Project Inquiry for Amit Lokhande')}&body=${encodeURIComponent(
    `Hi Amit,\n\nName: ${formData.name || '[Your Name]'}\nEmail: ${formData.email || '[Your Email]'}\n\nMessage:\n${formData.message || 'I would like to discuss a project with you.'}`
  )}`;

  // Real-time asynchronous in-browser submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMessage('');

    try {
      // Using FormSubmit AJAX API to deliver straight to data.profile.contactEmail in real-time
      const response = await fetch(`https://formsubmit.co/ajax/${data.profile.contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `New Portfolio Project Inquiry from ${formData.name}`,
          message: formData.message,
          _template: 'table',
          _captcha: 'false'
        })
      });

      const result = await response.json();

      if (response.ok && (result.success === 'true' || result.success === true || result.message)) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.message || 'Unable to deliver message right now.');
      }
    } catch (err: any) {
      console.warn('Real-time submission fallback:', err);
      // If network or CORS blocked, offer user fallback or mailto
      setStatus('error');
      setErrorMessage(err.message || 'Network error occurred. You can also message directly on WhatsApp or via Email below.');
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Quick 1-Click Connect & Direct Links */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/40">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Real-Time Contact</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Let's Build Something Great Together
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Have a freelance project, modern business website requirement, or full-stack software development inquiry? Reach out instantly via the form or 1-click messaging channels.
            </p>

            {/* Quick 1-Click Channels Card */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block font-semibold">
                Instant 1-Click Actions:
              </span>

              {/* WhatsApp 1-Click Direct Chat Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-950/80 to-[#0d101a] border border-emerald-500/30 hover:border-emerald-400/70 hover:shadow-lg hover:shadow-emerald-500/10 flex items-center justify-between gap-4 transition-all duration-200 group cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform shrink-0">
                    <MessageSquare className="w-5 h-5 fill-emerald-400/20" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-display font-bold text-white group-hover:text-emerald-300 transition-colors">
                        Chat on WhatsApp
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        Instant
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 truncate block">
                      Direct WhatsApp message with 1 click
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-emerald-300 group-hover:translate-x-0.5 transition-all shrink-0" />
              </a>

              {/* Direct Email 1-Click Card */}
              <div className="p-4 rounded-2xl bg-[#0d101a] border border-white/[0.08] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                      Direct Email
                    </span>
                    <a
                      href={mailtoUrl}
                      className="text-xs sm:text-sm font-mono text-cyan-300 font-semibold hover:underline truncate block"
                      title="Click to compose email"
                    >
                      {data.profile.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={mailtoUrl}
                    className="px-2.5 py-2 rounded-xl bg-[#161a29] text-xs font-medium text-slate-200 hover:text-white hover:bg-[#1f253a] border border-white/10 flex items-center gap-1 transition-colors"
                    title="Open mail client"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                    <span className="hidden sm:inline">Mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="px-2.5 py-2 rounded-xl bg-[#161a29] text-xs font-medium text-slate-200 hover:text-white hover:bg-[#1f253a] border border-white/10 flex items-center gap-1 transition-colors cursor-pointer"
                    title="Copy Email Address"
                  >
                    {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Response Time Guarantee */}
            <div className="p-3.5 rounded-xl bg-[#090b12] border border-white/[0.05] flex items-center gap-3 text-xs text-slate-400 font-mono">
              <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Typical response time: <strong className="text-slate-200 font-semibold">Under 24 hours</strong> (GMT+5:30)</span>
            </div>

            {/* Social Links */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block">
                Social Profiles & Code:
              </span>
              <div className="flex flex-wrap gap-2">
                {data.socialLinks.map((social, sIdx) => (
                  <a
                    key={sIdx}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0d101a] border border-white/[0.08] text-xs text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors font-mono"
                  >
                    <span>{social.platform}</span>
                    <ExternalLink className="w-3 h-3 text-slate-500" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Real-Time Form Submission */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0d101a] border border-white/[0.08] shadow-xl relative overflow-hidden">
              
              {/* Top Form Header */}
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-display font-bold text-white mb-1">
                    Send Direct Message
                  </h3>
                  <p className="text-xs text-slate-400">
                    Sends your message straight to {data.profile.contactEmail} in real-time.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/30 text-emerald-300 text-[10px] font-mono shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>Live Inbox Ready</span>
                </div>
              </div>

              {/* Success Notification Alert */}
              {status === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-sm flex items-start gap-3 animate-fadeIn">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-white">Message Sent Successfully in Real-Time!</p>
                    <p className="text-xs text-emerald-300/90 leading-relaxed">
                      Thank you for reaching out! Your message was delivered directly to Amit's inbox. You will receive a response shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setStatus('idle')}
                      className="text-xs underline text-emerald-300 hover:text-white pt-1 block cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              )}

              {/* Error Notification Alert */}
              {status === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div className="space-y-2 flex-1">
                    <p className="font-semibold text-white">Submission Notice</p>
                    <p className="text-xs text-rose-300/90 leading-relaxed">
                      {errorMessage}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={mailtoUrl}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-900 text-white text-xs font-mono font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send via Email Client</span>
                      </a>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/60 hover:bg-emerald-900 text-white text-xs font-mono font-semibold transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      Your Name <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Rahul Sharma / Alex Smith"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#121522] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">
                      Email Address <span className="text-cyan-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#121522] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">
                    Subject / Project Scope
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Business website inquiry or full-stack software development"
                    className="w-full px-4 py-2.5 rounded-xl bg-[#121522] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-1.5">
                    Message <span className="text-cyan-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, timeline, budget, or engineering requirements..."
                    className="w-full px-4 py-2.5 rounded-xl bg-[#121522] border border-white/10 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-500/40 transition-all resize-none"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all shadow-lg active:scale-95 cursor-pointer ${
                      status === 'loading'
                        ? 'bg-cyan-600 text-slate-950 opacity-75 cursor-wait'
                        : 'bg-gradient-to-r from-cyan-400 to-indigo-500 hover:from-cyan-300 hover:to-indigo-400 text-slate-950 shadow-cyan-500/20'
                    }`}
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending in Real-Time...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message in Real-Time</span>
                      </>
                    )}
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 text-xs font-mono font-semibold transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-emerald-400/20" />
                    <span>Prefer WhatsApp?</span>
                  </a>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
