import { Backdrop, Nav, SectionHeader, Footer } from '../components/Layout';
import ContactForm from '../components/ContactForm';
import {
  IconGlobe,
  IconMegaphone,
  IconBolt,
  IconCheck,
  IconArrow,
  IconPhone,
  IconMail,
  IconPin,
  IconClock,
  IconShield,
} from '../components/Icons';
import { site, credentials, services, builds, promises, steps, faqs } from '../data/site';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Work' },
  { href: '#process', label: 'Process' },
  { href: '#faq', label: 'FAQ' },
  { href: '/portfolio', label: 'Portfolio' },
];

const tone = {
  coral: { chip: 'bg-coral-500/15 text-coral-300', text: 'text-coral-300', dot: 'bg-coral-400' },
  lilac: { chip: 'bg-lilac-400/15 text-lilac-300', text: 'text-lilac-300', dot: 'bg-lilac-400' },
  mint: { chip: 'bg-mint-400/15 text-mint-300', text: 'text-mint-300', dot: 'bg-mint-400' },
};
const serviceIcon = { websites: IconGlobe, ads: IconMegaphone, automations: IconBolt };

function CodeCard() {
  return (
    <div className="card hidden overflow-hidden font-mono text-[13px] leading-6 shadow-2xl shadow-black/40 lg:block">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-coral-400/80" />
        <span className="h-3 w-3 rounded-full bg-lilac-400/80" />
        <span className="h-3 w-3 rounded-full bg-mint-400/80" />
        <span className="ml-2 text-zinc-400">sai.config.js</span>
      </div>
      <pre className="overflow-x-auto px-5 py-4 text-zinc-300">
        <code>
          <span className="text-lilac-300">const</span> sai = {'{'}
          {'\n'}  based: <span className="text-coral-300">"Orlando, FL"</span>,
          {'\n'}  builds: [<span className="text-coral-300">"websites"</span>, <span className="text-coral-300">"ads"</span>,
          {'\n'}           <span className="text-coral-300">"automations"</span>],
          {'\n'}  background: <span className="text-coral-300">"AI engineer"</span>,
          {'\n'}  youOwn: <span className="text-mint-300">"everything"</span>,
          {'\n'}  pricing: <span className="text-mint-300">"fixed"</span>,
          {'\n'}  replies: <span className="text-mint-300">"&lt; 24h"</span>,
          {'\n'}{'}'};
          {'\n'}
          {'\n'}<span className="text-zinc-400">// your phone, ringing more</span>
          {'\n'}sai.<span className="text-lilac-300">help</span>(yourBusiness);
        </code>
      </pre>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:pt-20 lg:grid-cols-[1.25fr_1fr] lg:pb-24">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-mint-400/25 bg-mint-400/10 px-3 py-1.5 text-sm text-mint-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-mint-400" />
            </span>
            {site.availability}
          </p>
          <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Websites, ads & automations for <span className="text-gradient">Central Florida</span> businesses.
          </h1>
          <div className="mt-6 flex max-w-xl items-start gap-4">
            <img
              src="/img/sai-face-96.webp"
              srcSet="/img/sai-face-96.webp 1x, /img/sai-face-192.webp 2x"
              width="56"
              height="56"
              alt="Sai Nagula"
              decoding="async"
              className="mt-1 h-14 w-14 shrink-0 rounded-full border-2 border-coral-400/60 object-cover"
            />
            <p className="text-lg leading-relaxed text-zinc-400 sm:text-xl">
              I’m Sai, a software engineer based in Orlando, Florida. I build fast websites, run your Google & Facebook ads and
              automate the busywork, so more customers find you and call.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn-primary">
              Book a free 15-min call <IconArrow />
            </a>
            <a href="#check" className="btn-ghost">
              Get a free website check
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-zinc-300">
            {['You own everything', 'Fixed prices', `Replies ${site.replyTime}`].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <IconCheck className="text-mint-400" /> {t}
              </li>
            ))}
          </ul>
        </div>
        <CodeCard />
      </div>
    </section>
  );
}

function Credentials() {
  return (
    <section aria-label="Background" className="border-y border-white/5 bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <p className="eyebrow mb-4 text-center">// engineer, not a template shop</p>
        <ul className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
          {credentials.map((c) => (
            <li key={c.label}>
              <p className="font-semibold text-white">{c.label}</p>
              <p className="text-sm text-zinc-400">{c.org}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <SectionHeader
        code="// services.map()"
        title="Three ways I help local businesses grow"
        sub="Pick one or bundle them. Every project gets a fixed quote before any work starts."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((s) => {
          const Icon = serviceIcon[s.id];
          const t = tone[s.color];
          return (
            <article key={s.id} className="card flex flex-col p-6 sm:p-7">
              <span className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${t.chip}`}>
                <Icon />
              </span>
              <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-zinc-400">{s.pitch}</p>
              <p className="mt-5 flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{s.price}</span>
                <span className="text-sm text-zinc-400">{s.priceNote}</span>
              </p>
              <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[15px] text-zinc-300">
                    <IconCheck className={`mt-0.5 shrink-0 ${t.text}`} /> {p}
                  </li>
                ))}
              </ul>
              <p className={`mt-auto pt-6 font-mono text-[13px] ${t.text}`}>+ {s.addon}</p>
            </article>
          );
        })}
      </div>

      <div id="check" className="card mt-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="eyebrow mb-2">// not sure what you need?</p>
          <h3 className="text-2xl font-semibold text-white">Get a free website check</h3>
          <p className="mt-2 max-w-2xl text-zinc-400">
            Send me your website or Google listing. I’ll record a short video showing 3 things to fix to get more
            calls. Free, no strings attached.
          </p>
        </div>
        <a href="#contact" className="btn-primary shrink-0">
          Get my free check <IconArrow />
        </a>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <SectionHeader
        code="// recent_builds.js"
        title="Real things I’ve built"
        sub="Before going local, I built systems like these for a cruise line team and a plumbing company."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {builds.map((b) => (
          <article key={b.title} className="card flex flex-col p-6">
            <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">{b.tag}</p>
            <h3 className="mt-2 text-lg font-semibold text-white">{b.title}</h3>
            <p className="mt-1 font-mono text-sm text-coral-300">{b.result}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{b.text}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {b.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
        <article className="flex flex-col justify-between rounded-2xl border border-dashed border-coral-400/40 bg-coral-500/[0.05] p-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-coral-300">Now booking</p>
            <h3 className="mt-2 text-lg font-semibold text-white">Your business here</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-300">
              My first 3 local clients get launch pricing in exchange for an honest review.
            </p>
          </div>
          <a href="#contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-coral-300 hover:text-coral-400">
            Claim a spot <IconArrow />
          </a>
        </article>
      </div>
    </section>
  );
}

function Promises() {
  return (
    <section className="border-y border-white/5 bg-white/[0.015]">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <SectionHeader
          code="// my_promises.js"
          title="No surprises. No lock-in."
          sub="The things that go wrong with cheap web guys don’t happen here."
        />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {promises.map((p) => (
            <div key={p.title} className="flex gap-4">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mint-400/10 text-mint-300">
                <IconShield />
              </span>
              <div>
                <h3 className="font-semibold text-white">{p.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-zinc-400">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <SectionHeader code="// how_it_works()" title="From first call to launch in about 2–3 weeks" />
      <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.title} className="card p-6">
            <span className="font-mono text-sm text-coral-300">0{i + 1}</span>
            <h3 className="mt-3 text-lg font-semibold text-white">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,340px)_1fr] md:gap-14">
        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="glow-coral absolute -inset-10 -z-10" aria-hidden="true" />
          <img
            src="/img/sai-400.webp"
            srcSet="/img/sai-400.webp 400w, /img/sai-720.webp 720w"
            sizes="(min-width: 768px) 340px, 90vw"
            width="400"
            height="500"
            loading="lazy"
            decoding="async"
            alt="Sai Nagula, smiling, in a black jacket"
            className="aspect-[4/5] w-full rounded-2xl border border-white/10 object-cover"
          />
        </div>
        <div>
          <p className="eyebrow mb-3">// who_am_i.js</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Hey, I’m Sai.</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-zinc-400">
            <p>
              I’m based in Orlando, Florida. Seminole High grad, UCF Computer Science, and now working on my Master’s in Machine
              Learning at Georgia Tech. By day I’m a Digital Product Analyst at a cruise line. Before that I built AI
              systems at Northrop Grumman.
            </p>
            <p>
              I started this because local businesses deserve the same quality tech big companies get, without the
              agency price tag or the runaround. When you work with me, you work with <em className="text-white">me</em>.
              No account managers, no outsourcing.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {['Based in Orlando', 'Meets in person', 'Answers his own phone'].map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="border-t border-white/5">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:py-24">
        <SectionHeader code="// faq.md" title="Questions I get a lot" center />
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5 py-1 sm:px-6">
              <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-3 text-left font-semibold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="font-mono text-xl text-coral-300 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="pb-5 leading-relaxed text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-white/5">
      <div className="glow-lilac pointer-events-none absolute -left-40 bottom-0 -z-10 h-[500px] w-[500px]" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <p className="eyebrow mb-3">// let’s_talk()</p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Let’s get your phone ringing.</h2>
          <p className="mt-4 text-lg leading-relaxed text-zinc-400">
            Book a free 15-minute call or ask for a free website check. No pressure, no sales pitch.
          </p>
          <ul className="mt-8 space-y-4 text-[15px]">
            <li>
              <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 text-white hover:text-coral-300">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-coral-500/15 text-coral-300">
                  <IconPhone />
                </span>
                Call or text {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all text-white hover:text-coral-300">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lilac-400/15 text-lilac-300">
                  <IconMail />
                </span>
                {site.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-zinc-300">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mint-400/15 text-mint-300">
                <IconPin />
              </span>
              {site.location} · serving {site.serviceArea}
            </li>
            <li className="flex items-center gap-3 text-zinc-300">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 text-zinc-300">
                <IconClock />
              </span>
              Replies {site.replyTime}
            </li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <div className="relative isolate">
      <Backdrop />
      <Nav links={links} cta={{ href: '#contact', label: 'Book a free call' }} />
      <main>
        <Hero />
        <Credentials />
        <Services />
        <Work />
        <Promises />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer variant="services" />
    </div>
  );
}
