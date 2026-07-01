import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import Button from '../components/common/Button';

const initialForm = { name: '', email: '', subject: '', type: 'general', message: '' };

export default function GetInvolved() {
  const revealRef = useScrollReveal();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    else if (form.message.trim().length < 20) errs.message = 'Please write at least 20 characters';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
      setForm(initialForm);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-lg border ${
      errors[field] ? 'border-alkebulan-red' : 'border-alkebulan-gray-light'
    } bg-white text-alkebulan-black placeholder-alkebulan-gray focus:outline-none focus:ring-2 focus:ring-alkebulan-green/30 focus:border-alkebulan-green transition-colors font-body`;

  return (
    <div ref={revealRef}>
      {/* Hero */}
      <section className="bg-alkebulan-charcoal py-20 lg:py-28 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-1/3 w-72 h-72 rounded-full bg-alkebulan-gold blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Get <span className="text-alkebulan-gold">Involved</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Join the movement. Your voice matters — whether as a researcher, storyteller, or community member. We'd love to hear from you.
          </p>
        </div>
      </section>
      <div className="kente-border" />

      {/* Contact Content */}
      <section className="py-16 lg:py-24 bg-alkebulan-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3 reveal">
              {submitted ? (
                <div className="p-8 rounded-xl bg-alkebulan-green/10 border border-alkebulan-green/30 text-center">
                  <div className="w-16 h-16 mx-auto rounded-full bg-alkebulan-green flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-alkebulan-black mb-2">Message Sent!</h3>
                  <p className="text-alkebulan-gray">Thank you for reaching out. We'll get back to you soon.</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-alkebulan-green font-medium hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-6 lg:p-8 shadow-sm border border-alkebulan-gray-light">
                  <h2 className="font-heading text-2xl font-bold text-alkebulan-black mb-6">Send Us a Message</h2>
                  <div className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-alkebulan-black mb-1.5">Name</label>
                        <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass('name')} />
                        {errors.name && <p className="text-xs sm:text-sm text-alkebulan-red mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-alkebulan-black mb-1.5">Email</label>
                        <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass('email')} />
                        {errors.email && <p className="text-xs sm:text-sm text-alkebulan-red mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-alkebulan-black mb-1.5">Inquiry Type</label>
                      <select name="type" value={form.type} onChange={handleChange} className={inputClass('type')}>
                        <option value="general">General Inquiry</option>
                        <option value="partnership">Partnership / Collaboration</option>
                        <option value="story">Submit a Story</option>
                        <option value="press">Press / Media</option>
                        <option value="feedback">Feedback</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-alkebulan-black mb-1.5">Subject</label>
                      <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" className={inputClass('subject')} />
                      {errors.subject && <p className="text-xs sm:text-sm text-alkebulan-red mt-1">{errors.subject}</p>}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-alkebulan-black mb-1.5">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us more..."
                        className={inputClass('message')}
                      />
                      {errors.message && <p className="text-xs sm:text-sm text-alkebulan-red mt-1">{errors.message}</p>}
                    </div>

                    <Button variant="secondary" size="lg" className="w-full" onClick={handleSubmit}>
                      Send Message
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6 reveal">
              {/* Connect */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-alkebulan-gray-light">
                <h3 className="font-heading font-bold text-lg text-alkebulan-black mb-4">Connect With Us</h3>
                <div className="space-y-4">
                  {[
                    { platform: 'Twitter / X', handle: '@AlkebulanVoices', icon: '𝕏' },
                    { platform: 'LinkedIn', handle: 'Alkébulan Voices', icon: 'in' },
                    { platform: 'Instagram', handle: '@alkebulanvoices', icon: '📷' },
                    { platform: 'YouTube', handle: 'Alkébulan Voices', icon: '▶' },
                  ].map((s) => (
                    <a
                      key={s.platform}
                      href="#"
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-alkebulan-cream transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-alkebulan-charcoal flex items-center justify-center text-white text-sm font-bold shrink-0">
                        {s.icon}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-alkebulan-black group-hover:text-alkebulan-green transition-colors">
                          {s.platform}
                        </div>
                        <div className="text-xs text-alkebulan-gray">{s.handle}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Email */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-alkebulan-gray-light">
                <h3 className="font-heading font-bold text-lg text-alkebulan-black mb-3">Email Us</h3>
                <a href="mailto:hello@alkebulanvoices.com" className="text-alkebulan-green hover:underline font-medium">
                  hello@alkebulanvoices.com
                </a>
                <p className="text-sm text-alkebulan-gray mt-2">
                  For press inquiries:{' '}
                  <a href="mailto:press@alkebulanvoices.com" className="text-alkebulan-green hover:underline">
                    press@alkebulanvoices.com
                  </a>
                </p>
              </div>

              {/* Partnership */}
              <div className="bg-alkebulan-gold-light rounded-xl p-6 border border-alkebulan-gold/20">
                <h3 className="font-heading font-bold text-lg text-alkebulan-black mb-3">Partnership Inquiries</h3>
                <p className="text-sm text-alkebulan-gray leading-relaxed">
                  Interested in collaborating with Alkébulan Voices? Whether you're a university, media organization, NGO, or corporate partner — we'd love to explore opportunities together.
                </p>
                <p className="text-sm text-alkebulan-gold font-semibold mt-3">
                  Select "Partnership / Collaboration" in the form to get started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
