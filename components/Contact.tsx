'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Send,
  CheckCircle,
  AlertCircle,
} from 'lucide-react';

import { profile } from '@/lib/data';
import { Reveal } from './Reveal';

const contactMethods = [
  {
    icon: Mail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, '')}`,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'Connect on LinkedIn',
    href: profile.linkedin,
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'View repositories',
    href: profile.github,
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');

  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setStatus('sending');
    setStatusMessage('');

    const formData = new FormData(e.currentTarget);

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

    if (!accessKey) {
      setStatus('error');
      setStatusMessage(
        'Contact form configuration is missing. Please try again later.'
      );
      console.error(
        'NEXT_PUBLIC_WEB3FORMS_KEY is not configured.'
      );
      return;
    }

    formData.append('access_key', accessKey);

    formData.append(
      'subject',
      `New Portfolio Inquiry from ${
        form.name || 'Website Visitor'
      }`
    );

    formData.append(
      'from_name',
      'Anmol Agarwal Portfolio'
    );

    try {
      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(
            Object.fromEntries(formData)
          ),
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus('success');

        setStatusMessage(
          'Message sent successfully! I will get back to you soon.'
        );

        setForm({
          name: '',
          email: '',
          message: '',
        });
      } else {
        setStatus('error');

        setStatusMessage(
          result.message ||
            'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      console.error(
        'Contact form error:',
        error
      );

      setStatus('error');

      setStatusMessage(
        'Unable to send the message. Please try again later.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-12">
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan">
              Get In Touch
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Let&apos;s work together.
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-ink-muted">
              Have a project, opportunity, or just want to
              connect? Send me a message and I&apos;ll get back
              to you soon.
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-5xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Contact Methods */}
          <Reveal className="grid gap-3">
            {contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  key={method.label}
                  href={method.href}
                  target={
                    method.label === 'LinkedIn' ||
                    method.label === 'GitHub'
                      ? '_blank'
                      : undefined
                  }
                  rel={
                    method.label === 'LinkedIn' ||
                    method.label === 'GitHub'
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className="focus-ring glass group flex items-center gap-4 rounded-2xl px-5 py-4 transition-transform hover:-translate-y-1"
                >
                  <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-surface-raised text-cyan">
                    <Icon size={16} />
                  </span>

                  <span>
                    <span className="block font-mono text-[11px] uppercase tracking-wide text-ink-muted">
                      {method.label}
                    </span>

                    <span className="block text-sm font-medium text-ink">
                      {method.value}
                    </span>
                  </span>
                </a>
              );
            })}
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="glass rounded-3xl p-6 sm:p-8"
            >
              <div className="grid gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        name: e.target.value,
                      })
                    }
                    className="focus-ring w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-muted/60"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        email: e.target.value,
                      })
                    }
                    className="focus-ring w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-muted/60"
                    placeholder="you@example.com"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        message: e.target.value,
                      })
                    }
                    className="focus-ring w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink outline-none placeholder:text-ink-muted/60"
                    placeholder="What would you like to say?"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-base transition-all hover:-translate-y-0.5 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-base border-t-transparent" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      Send Message
                    </>
                  )}
                </button>

                {/* Success Message */}
                {status === 'success' && (
                  <div className="flex items-start gap-2 rounded-xl border border-cyan/20 bg-cyan/5 px-4 py-3 text-sm text-cyan">
                    <CheckCircle
                      size={17}
                      className="mt-0.5 flex-shrink-0"
                    />

                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Error Message */}
                {status === 'error' && (
                  <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3 text-sm text-red-400">
                    <AlertCircle
                      size={17}
                      className="mt-0.5 flex-shrink-0"
                    />

                    <span>{statusMessage}</span>
                  </div>
                )}

                {/* Helper Text */}
                {status === 'idle' && (
                  <p className="text-center text-xs text-ink-muted">
                    Your message will be delivered directly to my email.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}