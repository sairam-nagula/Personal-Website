import { Backdrop, Nav, SectionHeader, Footer } from '../components/Layout';
import { IconArrow, IconGithub, IconLinkedin, IconMail } from '../components/Icons';
import { experience, projects, skills, education } from '../data/portfolio';
import { site } from '../data/site';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '/', label: 'Services' },
];

function Intro() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow mb-4">// portfolio.js</p>
          <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Sai Nagula<span className="text-coral-500">.</span>
            <br />
            <span className="text-gradient">Software & AI engineer.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Digital Product Analyst at Margaritaville at Sea, former AI Systems Engineer intern at Northrop Grumman, and
            M.S. Computer Science (Machine Learning) student at Georgia Tech. I build data pipelines, LLM systems and
            products people actually use.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <IconLinkedin /> LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              <IconGithub /> GitHub
            </a>
            <a href={`mailto:${site.email}`} className="btn-ghost">
              <IconMail /> Email me
            </a>
          </div>
        </div>
        <img
          src="/img/sai-400.webp"
          width="400"
          height="500"
          alt="Sai Nagula"
          decoding="async"
          fetchPriority="low"
          className="hidden aspect-[4/5] w-60 rounded-2xl border border-white/10 object-cover md:block"
        />
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// career.timeline()" title="Experience" />
      <ol className="relative space-y-10 border-l border-white/10 pl-6 sm:pl-8">
        {experience.map((e) => (
          <li key={e.role + e.org} className="relative">
            <span
              className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink-950 bg-coral-500 sm:-left-[39px]"
              aria-hidden="true"
            />
            <p className="font-mono text-sm text-zinc-400">{e.dates}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">
              {e.role} <span className="font-normal text-zinc-400">· {e.org}</span>
            </h3>
            {e.place && <p className="text-sm text-zinc-400">{e.place}</p>}
            <ul className="mt-3 max-w-3xl space-y-2">
              {e.points.map((p) => (
                <li key={p} className="flex gap-3 leading-relaxed text-zinc-400">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac-400" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// projects.filter(isCool)" title="Projects" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <article key={p.title} className="card flex flex-col p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-400">{p.year}</p>
                <h3 className="mt-1 text-lg font-semibold text-white">{p.title}</h3>
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/5 hover:text-white"
                aria-label={`${p.title} on GitHub`}
              >
                <IconGithub />
              </a>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-zinc-400">{p.text}</p>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              {p.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// education" title="Education" />
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <div key={e.school} className="card p-6">
            <p className="font-mono text-sm text-zinc-400">{e.dates}</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{e.school}</h3>
            <p className="text-zinc-400">{e.degree}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// tech_stack.map()" title="Skills" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="card p-6">
            <h3 className="font-semibold text-white">{g.group}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
        <a href="/" className="card group flex flex-col justify-between border-coral-400/30 bg-coral-500/[0.05] p-6 hover:border-coral-400/60">
          <div>
            <h3 className="font-semibold text-white">Need a website, ads or automation?</h3>
            <p className="mt-2 text-[15px] text-zinc-400">I help Central Florida businesses with all three.</p>
          </div>
          <span className="mt-4 inline-flex items-center gap-2 font-semibold text-coral-300">
            See services <IconArrow />
          </span>
        </a>
      </div>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <div className="relative isolate">
      <Backdrop />
      <Nav links={links} />
      <main>
        <Intro />
        <Experience />
        <Projects />
        <Education />
        <Skills />
      </main>
      <Footer variant="portfolio" />
    </div>
  );
}
