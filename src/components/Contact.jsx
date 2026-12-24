import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Send,
  Copy,
  Check,
  MessageCircle,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const copyToClipboard = async (text) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    await copyToClipboard(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = async () => {
    await copyToClipboard(personalInfo.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch('https://formsubmit.co/ajax/mohan.shankar62892@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.message,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json();

      if (response.ok && (data.success === 'true' || data.success === true)) {
        setStatus({
          type: 'success',
          message: 'Message sent successfully. I will respond shortly.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: 'Unable to send automatically. Please email me directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please email me directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 bg-slate-950/70 light:bg-white border-t border-slate-800 light:border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Let's <span className="text-cyan-400 light:text-sky-600">Connect</span>
          </h2>
          <p className="text-slate-300 light:text-slate-600 text-sm sm:text-base">
            I'm open to full-time opportunities in full-stack development and computer vision.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900/75 light:bg-slate-50 border border-slate-800 light:border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-white light:text-slate-900">
              Contact Details
            </h3>

            {/* Email */}
            <div className="p-4 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600">
                  <Mail size={14} className="text-cyan-400 light:text-sky-600" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 text-xs text-slate-300 light:text-slate-700 transition-colors"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check size={13} className="text-emerald-400 light:text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-sm font-medium text-white light:text-slate-900 hover:text-cyan-400 light:hover:text-sky-600 break-all font-mono"
              >
                {personalInfo.email}
              </a>
            </div>

            {/* Phone + Separate WhatsApp Action */}
            <div className="p-4 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600">
                  <Phone size={14} className="text-cyan-400 light:text-sky-600" />
                  Phone
                </span>
                <button
                  type="button"
                  onClick={handleCopyPhone}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-900 light:bg-slate-100 hover:bg-slate-800 light:hover:bg-slate-200 text-xs text-slate-300 light:text-slate-700 transition-colors"
                  aria-label="Copy phone number"
                >
                  {copiedPhone ? (
                    <Check size={13} className="text-emerald-400 light:text-emerald-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                  className="text-sm font-medium text-white light:text-slate-900 hover:text-cyan-400 light:hover:text-sky-600 font-mono"
                >
                  {personalInfo.phone}
                </a>
                <a
                  href={`https://wa.me/${personalInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 light:bg-emerald-50 border border-emerald-500/25 light:border-emerald-200 text-xs font-medium text-emerald-400 light:text-emerald-700 hover:bg-emerald-500/20 transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="p-4 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-200 space-y-1">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 light:text-slate-600">
                <MapPin size={14} className="text-cyan-400 light:text-sky-600" />
                Location
              </span>
              <div className="text-sm font-medium text-white light:text-slate-900">
                {personalInfo.location}
              </div>
            </div>

            {/* Social Links */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-200 light:text-slate-800 hover:border-cyan-500/50 transition-colors text-xs sm:text-sm font-semibold"
              >
                <Linkedin size={16} className="text-cyan-400 light:text-sky-600" />
                <span>LinkedIn</span>
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-200 light:text-slate-800 hover:border-cyan-500/50 transition-colors text-xs sm:text-sm font-semibold"
              >
                <Github size={16} className="text-cyan-400 light:text-sky-600" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          {/* Send a Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-slate-900/75 light:bg-slate-50 border border-slate-800 light:border-slate-200 space-y-5">
            <h3 className="text-lg font-bold text-white light:text-slate-900">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-slate-300 light:text-slate-700">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-slate-300 light:text-slate-700">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-medium text-slate-300 light:text-slate-700">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Role or project inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-medium text-slate-300 light:text-slate-700">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Write your message..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-300 text-slate-100 light:text-slate-900 placeholder-slate-500 text-sm focus:outline-none focus:border-cyan-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-white bg-cyan-600 hover:bg-cyan-500 light:bg-sky-700 light:hover:bg-sky-600 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {status?.type === 'success' && (
                <div
                  role="status"
                  className="p-3.5 rounded-xl bg-emerald-950/70 light:bg-emerald-50 border border-emerald-500/40 light:border-emerald-200 text-emerald-300 light:text-emerald-800 text-xs sm:text-sm flex items-center gap-2"
                >
                  <Check size={16} className="shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status?.type === 'error' && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-red-950/60 light:bg-red-50 border border-red-500/40 light:border-red-200 text-red-200 light:text-red-800 text-xs sm:text-sm flex items-center gap-2"
                >
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
