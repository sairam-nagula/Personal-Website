import { useEffect, useRef, useState } from 'react';
import { site } from '../data/site';
import { IconMenu, IconClose, IconGithub, IconLinkedin, IconMail } from './Icons';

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

// A soft glow that trails the mouse on desktop, so the page keeps its color
// below the hero. Off on touch screens and for people who prefer less motion.
export function CursorGlow() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !mouse || calm) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let frame = 0;
    let placed = false;

    // Ease toward the pointer so the glow trails slightly behind it.
    const tick = () => {
      x += (targetX - x) * 0.18;
      y += (targetY - y) * 0.18;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!placed) {
        x = targetX;
        y = targetY;
        placed = true;
      }
      el.style.opacity = '1';
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}

export function Nav({ links }) {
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

const footerLinks = [
  { href: `mailto:${site.email}`, label: 'Email', Icon: IconMail },
  { href: site.linkedin, label: 'LinkedIn', Icon: IconLinkedin, external: true },
  { href: site.github, label: 'GitHub', Icon: IconGithub, external: true },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 text-sm text-zinc-400 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-white">
            Sai Nagula<span className="text-coral-500">.</span>
          </p>
          <p className="mt-1">M.S. CS (Machine Learning) student, Georgia Tech · {site.location}</p>
        </div>
        <div className="flex items-center gap-2">
          {footerLinks.map(({ href, label, Icon, external }) => (
            <a
              key={label}
              href={href}
              {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="inline-flex h-10 w-10 items-center justify-center hover:text-white"
              aria-label={label}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-zinc-400" suppressHydrationWarning>© {year} Sai Nagula. All rights reserved.</p>
    </footer>
  );
}
