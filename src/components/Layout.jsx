import { useState } from 'react';
import { site } from '../data/site';
import { IconMenu, IconClose, IconGithub, IconLinkedin } from './Icons';

export function Backdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[900px] overflow-hidden" aria-hidden="true">
      <div className="bg-grid absolute inset-0" />
      <div className="glow-lilac absolute -left-40 -top-24 h-[520px] w-[520px]" />
      <div className="glow-coral absolute -right-32 top-24 h-[460px] w-[460px]" />
      <div className="glow-mint absolute left-1/3 top-[520px] h-[420px] w-[420px]" />
    </div>
  );
}

export function Nav({ links, cta }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink-950/80 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
        <a href="/" className="flex items-baseline gap-0.5 text-xl font-bold text-white" aria-label="Sai Nagula, home">
          Sai<span className="text-coral-500">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-[15px] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-zinc-300 transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {cta && (
            <a href={cta.href} className="btn-primary hidden min-h-[40px] px-4 py-2 text-sm sm:inline-flex">
              {cta.label}
            </a>
          )}
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-white md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <IconClose /> : <IconMenu />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-white/5 bg-ink-950 md:hidden">
          <ul className="mx-auto max-w-6xl px-5 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[48px] items-center text-lg text-zinc-200"
                >
                  {l.label}
                </a>
              </li>
            ))}
            {cta && (
              <li className="pb-2 pt-2">
                <a href={cta.href} onClick={() => setOpen(false)} className="btn-primary w-full">
                  {cta.label}
                </a>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  );
}

export function SectionHeader({ code, title, sub, center = false }) {
  return (
    <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow mb-3">{code}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-lg leading-relaxed text-zinc-400">{sub}</p>}
    </div>
  );
}

export function Footer({ variant }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-white">
            Sai Nagula<span className="text-coral-500">.</span>
          </p>
          <p className="mt-1">
            Websites, ads & automations · {site.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {variant === 'services' ? (
            <a href="/portfolio" className="hover:text-white">
              Hiring? See my portfolio →
            </a>
          ) : (
            <a href="/" className="hover:text-white">
              Need a website or ads? See services →
            </a>
          )}
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center hover:text-white" aria-label="LinkedIn">
            <IconLinkedin />
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 w-10 items-center justify-center hover:text-white" aria-label="GitHub">
            <IconGithub />
          </a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-zinc-400" suppressHydrationWarning>© {year} Sai Nagula. All rights reserved.</p>
    </footer>
  );
}
