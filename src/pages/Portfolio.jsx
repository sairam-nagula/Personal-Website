import { Backdrop, CursorGlow, Nav, SectionHeader, Footer } from '../components/Layout';
import { IconGithub, IconLinkedin, IconMail } from '../components/Icons';
import { experience, projects, skills, education } from '../data/portfolio';
import { site } from '../data/site';

const links = [
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
];

function Intro() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-12 pt-12 sm:pt-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="eyebrow mb-4">// portfolio.js</p>
          <h1 className="text-[2.5rem] font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Sai Nagula<span className="text-coral-500">.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            M.S. Computer Science (Machine Learning) student at Georgia Tech.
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
          srcSet="/img/sai-400.webp 400w, /img/sai-720.webp 720w"
          sizes="240px"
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

// Stands in for an organization name. The text underneath is a fixed
// placeholder, so the real name never reaches the page.
function HiddenOrg() {
  return (
    <>
      <span className="select-none text-zinc-100 blur-[5px]" aria-hidden="true">
        Company name
      </span>
      <span className="sr-only">company name hidden</span>
    </>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// career.timeline()" title="Experience" />
      <ol className="relative space-y-10 border-l border-white/10 pl-6 sm:pl-8">
        {experience.map((e) => (
          <li key={e.role + e.dates} className="relative">
            <span
              className="absolute -left-[31px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-ink-950 bg-coral-500 sm:-left-[39px]"
              aria-hidden="true"
            />
            <p className="font-mono text-sm text-zinc-400">{e.dates}</p>
            <h3 className="mt-1 text-xl font-semibold text-white">
              {e.role} <span className="font-normal text-zinc-400">· {e.org || <HiddenOrg />}</span>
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
    <section id="education" className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
      <SectionHeader code="// education" title="Education" />
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <div key={e.school} className="card group flex flex-col gap-4 p-6 sm:flex-row sm:gap-5">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
              <img
                src={e.logo.src}
                width={e.logo.width}
                height={e.logo.height}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-auto w-14 drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
              />
            </span>
            <div className="min-w-0">
              <p className="font-mono text-sm text-zinc-400">{e.dates}</p>
              <h3 className="mt-1 text-lg font-semibold text-white">{e.school}</h3>
              <p className="text-zinc-400">{e.degree}</p>
              {e.coursework && (
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  <span className="text-zinc-300">Coursework:</span> {e.coursework}
                </p>
              )}
            </div>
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
      <dl className="card divide-y divide-white/10">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-3 p-6 sm:grid-cols-[230px_1fr] sm:gap-8">
            <dt className="font-semibold text-white sm:pt-0.5">{g.group}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function PortfolioPage() {
  return (
    <div className="relative isolate">
      <Backdrop />
      <CursorGlow />
      <Nav links={links} />
      <main>
        <Intro />
        <Experience />
        <Projects />
        <Education />
        <Skills />
      </main>
      <Footer />
    </div>
  );
}
