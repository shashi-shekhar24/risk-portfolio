import TrackedLink from '@/app/components/TrackedLink';
import Story from '@/app/components/Story';
import { ANALYTICS_EVENTS as EV } from '@/utils/analytics';
import {
  site,
  hero,
  hiring,
  caseStudies,
  principles,
  experience,
  education,
  recommendations,
  imageCredits,
  type CaseStudy,
} from '@/content/site';

// ─── Shared pieces ───────────────────────────────────────────────────────────
const wrap = 'max-w-site mx-auto px-5 sm:px-8 lg:px-14';
const display = 'font-display tracking-[-0.03em]';
const sectionHeading = `${display} font-bold leading-[0.95] text-[clamp(2rem,10vw,5rem)] lg:text-[clamp(2.4rem,6vw,5rem)]`;
const anchor = 'scroll-mt-28 md:scroll-mt-16';

// Each case study's detail panel gets its own muted colour field.
const chapterColours = ['bg-ch1', 'bg-ch2', 'bg-ch3', 'bg-ch4', 'bg-ch5'];

const navLinks = [
  ['Work', '#work'],
  ['Approach', '#approach'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
] as const;

function Nav() {
  const pill =
    'inline-flex items-center h-9 px-4 rounded-full border border-paper/25 text-[0.82rem] font-medium text-paper hover:border-paper hover:bg-paper hover:text-night transition-colors duration-200';
  return (
    <header className="sticky top-0 z-50 bg-night/90 backdrop-blur border-b border-paper/10">
      <div className={`${wrap} grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-3 h-16`}>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-2" role="list">
            {navLinks.slice(0, 2).map(([label, href]) => (
              <li key={href}>
                <a href={href} className={pill}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#top"
          className={`${display} font-extrabold text-[1.05rem] md:text-[1.15rem] text-paper whitespace-nowrap md:justify-self-center`}
        >
          {site.name}
        </a>
        <div className="flex items-center justify-end gap-2">
          <ul className="hidden md:flex items-center gap-2" role="list">
            {navLinks.slice(2).map(([label, href]) => (
              <li key={href}>
                <a href={href} className={pill}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <TrackedLink
            href={site.resumePdf}
            event={EV.RESUME_DOWNLOADED}
            data={{ source: 'nav' }}
            external
            className="inline-flex items-center h-9 px-4 rounded-full bg-paper text-night text-[0.82rem] font-semibold whitespace-nowrap hover:bg-signal transition-colors duration-200"
          >
            Resume (PDF)
          </TrackedLink>
        </div>
      </div>
      {/* Phones: every section link stays visible in a second row, so Contact is always one tap away. */}
      <nav aria-label="Primary" className="md:hidden border-t border-paper/10">
        <ul className={`${wrap} flex items-center justify-between gap-4 h-11 overflow-x-auto`} role="list">
          {navLinks.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className={`flex items-center h-11 whitespace-nowrap text-[0.85rem] font-medium ${
                  href === '#contact' ? 'text-signal font-semibold' : 'text-paper/80'
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" aria-labelledby="hero-h" className="bg-night text-paper overflow-hidden">
      <div className={`${wrap} pt-10 md:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 lg:items-end`}>
        <div className="lg:col-span-7">
          <p className="text-[0.95rem] leading-[1.5] text-paperMuted max-w-[46ch]">{hero.status}</p>
          <h1
            id="hero-h"
            data-split
            className={`${display} font-extrabold leading-[0.86] text-[clamp(3.5rem,14vw,9rem)] mt-6 md:mt-8`}
          >
            <span className="split-mask">
              <span className="split-word">Shashi</span>
            </span>
            <br />
            <span className="split-mask">
              <span className="split-word">Shekhar</span>
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            <TrackedLink
              href={site.calendly}
              event={EV.CALENDLY_CLICKED}
              external
              className="inline-flex items-center h-12 px-6 rounded-full bg-signal text-ink text-[0.95rem] font-semibold hover:bg-paper transition-colors duration-200"
            >
              Book a 30-minute call
            </TrackedLink>
            <a
              href="#work"
              className="inline-flex items-center h-12 px-6 rounded-full border border-paper/30 text-paper text-[0.95rem] font-medium hover:border-paper transition-colors duration-200"
            >
              Read the work
            </a>
          </div>
        </div>
        <div className="lg:col-span-5 justify-self-end w-[64vw] max-w-[300px] sm:max-w-[340px] lg:w-full lg:max-w-[480px] lg:-mb-10">
          <div data-parallax="-0.06">
            <img
              src="/images/shashi-760.jpg"
              srcSet="/images/shashi-420.jpg 420w, /images/shashi-760.jpg 760w"
              sizes="(min-width: 1024px) 480px, 64vw"
              width={760}
              height={760}
              alt="Portrait of Shashi Shekhar"
              fetchPriority="high"
              className="block w-full aspect-square object-cover"
            />
          </div>
        </div>
      </div>

      {/* The outcomes, at billboard scale, close the opening frame. */}
      <dl className="mt-10 md:mt-14 border-t border-paper/15">
        <div className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
          {hero.proof.map((p, i) => (
            <div
              key={p.n}
              className={`flex flex-col-reverse justify-end py-6 md:py-9 pr-3 sm:pr-4 ${
                i % 2 === 1 ? 'pl-3 sm:pl-6 border-l border-paper/15' : ''
              } ${i > 0 ? 'lg:pl-8 lg:border-l lg:border-paper/15' : ''} ${i > 1 ? 'border-t lg:border-t-0 border-paper/15' : ''}`}
            >
              <dt className="mt-3 text-[0.85rem] md:text-[0.95rem] leading-[1.45] text-paperMuted max-w-[24ch]">{p.d}</dt>
              <dd
                className={`${display} font-bold leading-none text-[clamp(1.55rem,7.6vw,4rem)] lg:text-[clamp(2.4rem,3.5vw,3.5rem)] text-paper whitespace-nowrap`}
              >
                {p.n}
              </dd>
            </div>
          ))}
        </div>
      </dl>
    </section>
  );
}

/** The positioning sentence, read at scroll pace. */
function Statement() {
  return (
    <section aria-label="What I do" className="bg-night text-paper border-t border-paper/10">
      <div className={`${wrap} py-24 md:py-40`}>
        <p data-words className={`${display} font-semibold leading-[1.08] text-[clamp(1.9rem,4.6vw,4.2rem)] max-w-[22ch]`}>
          {hero.headline}
        </p>
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-x-10">
          <p className="lg:col-start-6 lg:col-span-7 text-[1.05rem] md:text-[1.12rem] leading-[1.7] text-paperMuted max-w-[60ch]" data-reveal>
            {hero.sub}
          </p>
        </div>
      </div>
    </section>
  );
}

function Hiring() {
  return (
    <section aria-labelledby="hiring-h" className="bg-night2 text-paper border-t border-paper/10">
      <div className={`${wrap} py-10 md:py-12 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6`}>
        <h2 id="hiring-h" className="lg:col-span-3 text-[1.05rem] font-semibold leading-[1.4]">
          If you are hiring from abroad
        </h2>
        <dl className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-5">
          {hiring.map(h => (
            <div key={h.k}>
              <dt className="text-[0.85rem] text-paperMuted mb-1">{h.k}</dt>
              <dd className="text-[0.98rem] leading-[1.5] text-paper">{h.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** One case study: a photograph that holds while its title rises, then the detail panel slides over it. */
function Chapter({ cs, n, total }: { cs: CaseStudy; n: number; total: number }) {
  return (
    <article id={cs.id} aria-labelledby={`${cs.id}-h`} className={anchor}>
      <div data-scene className="relative h-[135svh] md:h-[175svh]">
        <div data-scene-sticky className="sticky top-0 h-[100svh] overflow-hidden bg-night">
          <img
            data-scene-media
            src={`${cs.image.base}-1600.jpg`}
            srcSet={`${cs.image.base}-1600.jpg 1600w, ${cs.image.base}-2880.jpg 2880w`}
            sizes="100vw"
            width={2880}
            height={1800}
            alt={cs.image.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          {/* A scrim from the bottom keeps the chapter title readable over any photograph. */}
          <div data-scene-shade aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(18,17,16,0.92)_0%,rgba(18,17,16,0.55)_32%,rgba(18,17,16,0)_62%),linear-gradient(to_right,rgba(18,17,16,0.55)_0%,rgba(18,17,16,0)_55%)]" />
          <div data-scene-copy className={`${wrap} absolute inset-x-0 bottom-0 pb-12 md:pb-20 text-paper`}>
            <p className="text-[0.92rem] font-medium text-paper/80">
              {String(n).padStart(2, '0')} / {String(total).padStart(2, '0')} · {cs.context}
            </p>
            <h3 id={`${cs.id}-h`} className={`${display} font-bold leading-[0.95] text-[clamp(2.4rem,6vw,5.6rem)] mt-4 max-w-[14ch]`}>
              {cs.title}
            </h3>
            {cs.figures ? (
              <dl className="mt-8 md:mt-10 flex flex-wrap gap-x-12 gap-y-6">
                {cs.figures.map(f => (
                  <div key={f.n} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[0.92rem] leading-[1.4] text-paper/80 max-w-[22ch]">{f.d}</dt>
                    <dd className={`${display} font-bold leading-none text-[clamp(2.5rem,5vw,4.4rem)] whitespace-nowrap`}>{f.n}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-7 text-[1.1rem] md:text-[1.25rem] leading-[1.5] font-medium text-paper max-w-[44ch]">{cs.outcome}</p>
            )}
          </div>
        </div>
      </div>

      <div className={`${chapterColours[(n - 1) % chapterColours.length]} text-ink relative z-10`}>
        <div className={`${wrap} py-14 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-10`}>
          <figure className="lg:col-span-4 order-2 lg:order-1" data-reveal>
            <figcaption className="text-[0.98rem] font-semibold mb-4">{cs.flowLabel}</figcaption>
            <ol className="space-y-4" role="list">
              {cs.flow.map((s, i) => (
                <li
                  key={s}
                  className={`border-t-2 pt-3 text-[0.98rem] leading-[1.45] ${
                    i === cs.flow.length - 1 ? 'border-ink font-semibold text-ink' : 'border-ink/35 text-inkSoft'
                  }`}
                >
                  <span className="block text-[0.82rem] text-inkSoft mb-1">Step {i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          </figure>
          <dl className="lg:col-start-6 lg:col-span-7 order-1 lg:order-2 border-t border-ink/25" data-reveal>
            {cs.rows.map(r => (
              <div key={r.label} className="grid grid-cols-1 sm:grid-cols-[8rem_1fr] gap-1 sm:gap-6 py-5 border-b border-ink/25">
                <dt className="text-[0.98rem] font-semibold">{r.label}</dt>
                <dd className="text-[1rem] leading-[1.7] text-inkSoft">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-h" className={anchor}>
      <div className="bg-night text-paper border-t border-paper/10">
        <div className={`${wrap} py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6`}>
          <h2 id="work-h" className={`${sectionHeading} lg:col-span-6`} data-reveal>
            Selected work
          </h2>
          <p className="lg:col-start-7 lg:col-span-6 text-[1.05rem] leading-[1.7] text-paperMuted self-end max-w-[60ch]" data-reveal>
            Five pieces of work, each with the decision it changed and the context to follow it without knowing the product.
            Every one cleared second-line risk, model risk management, legal and compliance review before production. Loss
            figures are changes, not levels; details covered by confidentiality are left out.
          </p>
        </div>
      </div>
      {caseStudies.map((cs, i) => (
        <Chapter key={cs.id} cs={cs} n={i + 1} total={caseStudies.length} />
      ))}
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" aria-labelledby="approach-h" className={`bg-paper text-ink ${anchor}`}>
      <div className={`${wrap} py-16 md:py-28`}>
        <h2 id="approach-h" className={`${sectionHeading} max-w-[16ch]`} data-reveal>
          What the work has taught me
        </h2>
        <ol className="mt-12 md:mt-16 border-t border-ink/20" role="list">
          {principles.map(p => (
            <li key={p.title} className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-4 py-9 md:py-12 border-b border-ink/20" data-reveal>
              <h3 className={`${display} font-bold leading-[1.02] text-[clamp(1.7rem,3.4vw,3rem)] lg:col-span-6`}>{p.title}</h3>
              <p className="lg:col-start-8 lg:col-span-5 text-[1.05rem] leading-[1.7] text-inkSoft self-end">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Experience() {
  const entries = [
    ...experience.map(r => ({ key: r.company, period: r.period, title: r.title, org: `${r.company}, ${r.place}`, lines: r.lines })),
    { key: 'education', period: education.year, title: education.degree, org: education.school, lines: [] as string[] },
  ];
  return (
    <section id="experience" aria-labelledby="exp-h" className={`bg-night text-paper ${anchor}`}>
      <div className={`${wrap} py-16 md:py-28`}>
        <h2 id="exp-h" className={sectionHeading} data-reveal>
          Experience
        </h2>
        {/* The rule on the left fills as the reader moves through the roles. */}
        <div data-timeline className="relative mt-12 md:mt-16 pl-7 md:pl-10">
          <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-paper/15">
            <div data-timeline-fill className="h-full w-full origin-top bg-signal" />
          </div>
          <ol role="list">
          {entries.map(r => (
            <li key={r.key} className="relative grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-3 pb-12 md:pb-14 last:pb-0" data-reveal>
              <span aria-hidden="true" className="absolute -left-7 md:-left-10 top-[0.55rem] -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-paper" />
              <p className="lg:col-span-3 text-[0.95rem] text-paperMuted lg:pt-1.5">{r.period}</p>
              <div className="lg:col-span-9">
                <h3 className={`${display} font-bold leading-[1.1] text-[clamp(1.35rem,2.2vw,1.85rem)]`}>{r.title}</h3>
                <p className="mt-1 text-[1rem] text-paperMuted">{r.org}</p>
                {r.lines.length > 0 && (
                  <ul className="mt-4 space-y-2 max-w-[72ch]" role="list">
                    {r.lines.map(l => (
                      <li key={l} className="text-[1rem] leading-[1.65] text-paper/85">
                        {l}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Recommendations() {
  return (
    <section id="recommendations" aria-labelledby="recs-h" className={`bg-paper text-ink ${anchor}`}>
      <div className={`${wrap} py-16 md:py-28`}>
        <h2 id="recs-h" className={sectionHeading} data-reveal>
          Recommendations
        </h2>
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-x-14 gap-y-14">
          {recommendations.map((r, i) => (
            <figure key={r.name} className="flex flex-col border-t-2 border-ink pt-7" data-reveal data-reveal-delay={i * 0.12}>
              <blockquote className="space-y-4 flex-1">
                {r.paragraphs.map(t => (
                  <p key={t} className="text-[1.1rem] md:text-[1.18rem] leading-[1.65] text-ink">
                    {t}
                  </p>
                ))}
              </blockquote>
              <figcaption className="mt-8">
                <p className="text-[1rem] font-semibold">{r.name}</p>
                <p className="text-[0.95rem] text-inkSoft">{r.relation}</p>
                <p className="text-[0.95rem] text-muted">
                  {r.now} · {r.date}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-12 text-[0.95rem] text-muted">
          Quoted word for word from{' '}
          <TrackedLink
            href={site.linkedin}
            event={EV.LINKEDIN_CLICKED}
            data={{ source: 'recommendations' }}
            external
            className="text-ink underline underline-offset-4 decoration-ink/40 hover:decoration-ink"
          >
            my LinkedIn profile
          </TrackedLink>
          .
        </p>
      </div>
    </section>
  );
}

function Contact() {
  const rows = [
    { k: 'Email', v: site.email, href: `mailto:${site.email}`, ev: EV.EMAIL_CLICKED, ext: false },
    { k: 'LinkedIn', v: 'in/shashi--shekhar', href: site.linkedin, ev: EV.LINKEDIN_CLICKED, ext: true },
    { k: 'Resume', v: 'One-page PDF', href: site.resumePdf, ev: EV.RESUME_DOWNLOADED, ext: true },
  ];
  return (
    <section id="contact" aria-labelledby="contact-h" className={`bg-signal text-ink ${anchor}`}>
      <div className={`${wrap} py-16 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-12`}>
        <div className="lg:col-span-7" data-reveal>
          <h2 id="contact-h" className={`${display} font-extrabold leading-[0.9] text-[clamp(2.9rem,8vw,7rem)]`}>
            Hiring for credit risk?
          </h2>
          <p className="mt-7 text-[1.08rem] leading-[1.65] max-w-[46ch]">
            I am based in India and open to relocation. I need visa sponsorship outside India, and I am glad to talk through
            timing on a first call.
          </p>
          <TrackedLink
            href={site.calendly}
            event={EV.CALENDLY_CLICKED}
            data={{ source: 'contact' }}
            external
            className="mt-9 inline-flex items-center h-14 px-7 rounded-full bg-ink text-paper text-[1rem] font-semibold hover:bg-night2 transition-colors duration-200"
          >
            Book a 30-minute call
          </TrackedLink>
        </div>
        <ul className="lg:col-start-9 lg:col-span-4 self-end border-t border-ink/30" role="list" data-reveal data-reveal-delay={0.1}>
          {rows.map(r => (
            <li key={r.k} className="border-b border-ink/30">
              <TrackedLink
                href={r.href}
                event={r.ev}
                data={{ source: 'contact' }}
                external={r.ext}
                className="group flex items-baseline justify-between gap-4 py-4"
              >
                <span className="text-[0.92rem] font-semibold w-20 shrink-0">{r.k}</span>
                <span className="flex-1 min-w-0 text-[1rem] break-words underline-offset-4 group-hover:underline">{r.v}</span>
                <span aria-hidden="true" className="shrink-0">
                  →
                </span>
              </TrackedLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-night text-paperMuted">
      <div className={`${wrap} py-10 grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-6 text-[0.88rem]`}>
        <div className="lg:col-span-4">
          <p className="text-paper">© 2026 {site.name}</p>
          <p>{site.role}</p>
        </div>
        <div className="lg:col-span-8">
          <p className="text-paper mb-2">Photographs</p>
          <ul className="space-y-1" role="list">
            {imageCredits.map(c => (
              <li key={c.page}>
                <a href={c.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-paper/30 hover:text-paper">
                  {c.title.replace(/\.(jpe?g|png)$/i, '')}
                </a>{' '}
                by {c.artist}, {c.license}. Cropped.
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default function Page() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[9999] focus:px-4 focus:py-2 focus:bg-paper focus:text-night focus:rounded"
      >
        Skip to main content
      </a>
      <Nav />
      <main id="main-content">
        <Hero />
        <Statement />
        <Hiring />
        <Work />
        <Approach />
        <Experience />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      <Story />
    </>
  );
}
