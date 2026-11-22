import { useState } from 'react';
import { site } from '../data/site';
import { IconCheck } from './Icons';

const topics = [
  'Free website check',
  'Book a free 15-min call',
  'New website',
  'Google / Facebook ads',
  'Automation or AI receptionist',
  'Not sure yet',
];

export default function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company_website) return; // spam trap

    if (!site.formEndpoint) {
      const body = [
        `Name: ${data.name}`,
        `Business: ${data.business || '-'}`,
        `Phone: ${data.phone || '-'}`,
        `Looking for: ${data.topic}`,
        '',
        data.message || '',
      ].join('\n');
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `${data.topic}: ${data.business || data.name}`
      )}&body=${encodeURIComponent(body)}`;
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Request failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="card flex flex-col items-start gap-3 p-6 sm:p-8" role="status">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-mint-400/15 text-mint-300">
          <IconCheck />
        </span>
        <p className="text-xl font-semibold text-white">Thanks! I’ll get back to you {site.replyTime}.</p>
        <p className="text-zinc-400">
          Need me sooner? Call or text <a className="text-coral-400 underline" href={`tel:${site.phoneHref}`}>{site.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="card grid gap-4 p-6 sm:grid-cols-2 sm:p-8" noValidate={false}>
      <div className="sm:col-span-1">
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-zinc-200">
          Your name
        </label>
        <input id="name" name="name" required autoComplete="name" className="field" placeholder="Jane Smith" />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="business" className="mb-2 block text-sm font-medium text-zinc-200">
          Business name
        </label>
        <input id="business" name="business" autoComplete="organization" className="field" placeholder="Smith Plumbing" />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-zinc-200">
          Email
        </label>
        <input id="email" name="email" type="email" required autoComplete="email" className="field" placeholder="jane@smithplumbing.com" />
      </div>
      <div className="sm:col-span-1">
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-zinc-200">
          Phone <span className="text-zinc-400">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="(407) 555-0123" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="topic" className="mb-2 block text-sm font-medium text-zinc-200">
          What can I help with?
        </label>
        <select id="topic" name="topic" className="field" defaultValue={topics[0]}>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-200">
          Your website or a few words about your business
        </label>
        <textarea id="message" name="message" rows={4} className="field" placeholder="smithplumbing.com, we want more calls from Lake Mary" />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-zinc-400">I reply {site.replyTime}. No spam, ever.</p>
        <button type="submit" className="btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
        </button>
      </div>
      {status === 'error' && (
        <p className="text-sm text-coral-300 sm:col-span-2" role="alert">
          Something went wrong. Please email {site.email} or call {site.phone}.
        </p>
      )}
    </form>
  );
}
