import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Code2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  Palette,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

import {
  filterPortfolioProjects,
  portfolioActivities,
  portfolioCertifications,
  portfolioEvents,
  portfolioHighlights,
  portfolioProfile,
  portfolioProjectFilters,
  portfolioProjects,
  portfolioSkills,
  type PortfolioProjectFilter,
} from "@/lib/portfolio-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Indusree V — Information Technology Portfolio" },
      {
        name: "description",
        content:
          "Meet Indusree V, an Information Technology student exploring Generative AI, research, full-stack development, and design.",
      },
      { property: "og:title", content: "Indusree V — Information Technology Portfolio" },
      {
        property: "og:description",
        content: "Projects, research, skills, and milestones from Indusree V.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeFilter, setActiveFilter] = useState<PortfolioProjectFilter>("All");
  const [expandedProject, setExpandedProject] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = filterPortfolioProjects(activeFilter);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Journey", href: "#journey" },
    { label: "Connect", href: "#contact" },
  ] as const;

  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <div className="site-header__inner page-width">
          <a className="wordmark" href="#top" aria-label="Indusree V, back to top">
            INDUSREE <span>V.</span>
          </a>

          <nav
            className={`site-nav${menuOpen ? " site-nav--open" : ""}`}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                className="site-nav__link"
                href={item.href}
                key={item.label}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-contact" href={`mailto:${portfolioProfile.email}`}>
            <span>Let’s talk</span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </a>

          <button
            className="mobile-menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero-section page-width" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-copy__eyebrow">
              <span className="eyebrow__spark" aria-hidden="true" />
              <span>INFORMATION TECHNOLOGY · KPRIET</span>
            </div>
            <p className="hero-pretitle">A curious mind, building forward.</p>
            <h1 className="hero-title" id="hero-title">
              Hello, I’m
              <span className="hero-title__name">Indusree V.</span>
            </h1>
            <p className="hero-description">
              An Information Technology student exploring <strong>Generative AI</strong>,
              emerging technology, and thoughtful digital experiences.
            </p>
            <div className="hero-actions">
              <a className="button button--gold" href="#work">
                Explore my work <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button--quiet" href={`mailto:${portfolioProfile.email}`}>
                <Mail aria-hidden="true" size={16} /> Get in touch
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href={portfolioProfile.links[0].href} target="_blank" rel="noreferrer">
                <Linkedin aria-hidden="true" size={17} />
                <span>LinkedIn</span>
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
              <a href={portfolioProfile.links[1].href} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" size={17} />
                <span>GitHub</span>
                <ArrowUpRight aria-hidden="true" size={13} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Decorative layered 3D monogram artwork">
            <div className="hero-art__glow" />
            <div className="hero-art__orbit hero-art__orbit--outer" />
            <div className="hero-art__orbit hero-art__orbit--inner" />
            <div className="hero-art__plate hero-art__plate--back" />
            <div className="hero-art__plate hero-art__plate--front">
              <span className="hero-art__monogram">IV</span>
              <span className="hero-art__caption">curiosity in motion</span>
            </div>
            <div className="hero-art__seal" aria-hidden="true">
              <Sparkles size={18} />
            </div>
            <div className="hero-float hero-float--one">
              <Code2 aria-hidden="true" size={16} /> Java &amp; full stack
            </div>
            <div className="hero-float hero-float--two">
              <Network aria-hidden="true" size={16} /> Generative AI
            </div>
            <div className="hero-art__footnote">LEARN · DESIGN · BUILD</div>
          </div>

          <a className="scroll-cue" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown aria-hidden="true" size={15} />
          </a>
        </section>

        <section className="highlight-strip page-width" aria-label="Portfolio highlights">
          {portfolioHighlights.map((highlight, index) => (
            <div className="highlight" key={highlight.label}>
              <span className="highlight__index">0{index + 1}</span>
              <span className="highlight__value">{highlight.value}</span>
              <span className="highlight__label">{highlight.label}</span>
            </div>
          ))}
        </section>

        <section className="content-section page-width" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 — A LITTLE ABOUT ME</p>
              <h2 className="section-title" id="about-title">
                A curious builder,
                <br />
                <em>with a designer’s eye.</em>
              </h2>
            </div>
            <p className="section-heading__aside">Grounded in learning. Open to what’s next.</p>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <p className="about-copy__lead">Technology feels most exciting when it brings people and ideas together.</p>
              <p className="about-copy__body">{portfolioProfile.summary}</p>
              <div className="about-signoff">
                <span className="about-signoff__line" />
                <span>Always learning, always curious</span>
              </div>
            </div>

            <div className="focus-card">
              <div className="focus-card__header">
                <span className="focus-card__icon"><Sparkles aria-hidden="true" size={18} /></span>
                <span className="section-kicker">WHAT I’M EXPLORING</span>
              </div>
              <div className="focus-item">
                <span className="focus-item__number">01</span>
                <div><h3>Generative AI</h3><p>Curiosity for emerging technology and new possibilities.</p></div>
              </div>
              <div className="focus-item">
                <span className="focus-item__number">02</span>
                <div><h3>Full-stack foundations</h3><p>Building on Java Full Stack training and frontend experience.</p></div>
              </div>
              <div className="focus-item">
                <span className="focus-item__number">03</span>
                <div><h3>Design with intent</h3><p>Bringing visual thinking to IEEE Computer Society activities.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="page-width">
            <div className="section-heading section-heading--work">
              <div>
                <p className="section-kicker">02 — SELECTED WORK</p>
                <h2 className="section-title" id="work-title">
                  Ideas, research
                  <br />
                  <em>&amp; real experience.</em>
                </h2>
              </div>
              <p className="section-heading__aside">A growing body of work, made with care and collaboration.</p>
            </div>

            <div className="project-toolbar">
              <div className="filter-list" role="group" aria-label="Filter portfolio work">
                {portfolioProjectFilters.map((filter) => (
                  <button
                    className={`filter-button${activeFilter === filter ? " filter-button--active" : ""}`}
                    key={filter}
                    type="button"
                    aria-pressed={activeFilter === filter}
                    onClick={() => {
                      setActiveFilter(filter);
                      setExpandedProject(null);
                    }}
                  >
                    {filter === "All" ? "All work" : filter}
                  </button>
                ))}
              </div>
              <span className="project-count" aria-live="polite">
                {String(visibleProjects.length).padStart(2, "0")} FEATURED ITEMS
              </span>
            </div>

            <div className="work-grid">
              {visibleProjects.map((project, index) => {
                const projectId = project.title.toLowerCase().replaceAll(" ", "-");
                const isExpanded = expandedProject === projectId;

                return (
                  <article className="work-card" key={project.title}>
                    <div className={`work-card__art work-card__art--${project.category.toLowerCase()}`}>
                      <span className="work-card__serial">0{index + 1} / 03</span>
                      <span className="work-card__symbol" aria-hidden="true">
                        {project.category === "Research" ? <BookOpen size={29} /> : null}
                        {project.category === "Development" ? <Code2 size={29} /> : null}
                        {project.category === "Innovation" ? <Network size={29} /> : null}
                      </span>
                      <span className="work-card__art-caption">{project.category.toUpperCase()}</span>
                      <span className="work-card__art-ring work-card__art-ring--one" />
                      <span className="work-card__art-ring work-card__art-ring--two" />
                    </div>
                    <div className="work-card__body">
                      <div className="work-card__meta">
                        <span>{project.category}</span>
                        <span className="work-card__meta-dot" />
                        <span>Selected experience</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p className="work-card__description">{project.description}</p>
                      <div className="work-card__tags">
                        {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      </div>
                      <button
                        className="work-card__expand"
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={`detail-${projectId}`}
                        onClick={() => setExpandedProject(isExpanded ? null : projectId)}
                      >
                        {isExpanded ? "Close details" : "Read project notes"}
                        <ArrowUpRight aria-hidden="true" size={15} />
                      </button>
                      <div className="work-card__detail" id={`detail-${projectId}`} hidden={!isExpanded}>
                        <p>{project.detail}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
            <p className="work-note">
              <Sparkles aria-hidden="true" size={15} /> More work will find its way here as I keep learning and building.
            </p>
          </div>
        </section>

        <section className="credentials-section page-width" aria-labelledby="credentials-title">
          <div className="section-heading section-heading--compact">
            <div>
              <p className="section-kicker">03 — LEARNING IN PRACTICE</p>
              <h2 className="section-title" id="credentials-title">
                Skills &amp; <em>certifications.</em>
              </h2>
            </div>
            <p className="section-heading__aside">A foundation shaped by study, practice, and curiosity.</p>
          </div>

          <div className="credential-layout">
            <div className="skill-panel">
              <div className="panel-heading">
                <span className="panel-heading__icon"><Code2 aria-hidden="true" size={17} /></span>
                <h3>Skills &amp; languages</h3>
              </div>
              {portfolioSkills.map((group) => (
                <div className="skill-row" key={group.label}>
                  <span>{group.label}</span>
                  <div className="skill-row__items">
                    {group.items.map((skill) => <span className="skill-pill" key={skill}>{skill}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cert-grid">
              {portfolioCertifications.map((certification) => (
                <article className="cert-card" key={certification.title}>
                  <span className="cert-card__icon" aria-hidden="true">
                    {certification.category === "Design" ? <Palette size={18} /> : null}
                    {certification.category === "Security" ? <ShieldCheck size={18} /> : null}
                    {certification.category === "Technical" ? <Network size={18} /> : null}
                    {certification.category === "Development" ? <BriefcaseBusiness size={18} /> : null}
                  </span>
                  <span className="cert-card__category">{certification.category}</span>
                  <h3>{certification.title}</h3>
                  <p>{certification.issuer}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="journey-section" id="journey" aria-labelledby="journey-title">
          <div className="page-width">
            <div className="section-heading section-heading--work">
              <div>
                <p className="section-kicker">04 — THE JOURNEY SO FAR</p>
                <h2 className="section-title" id="journey-title">
                  Learning by <em>doing.</em>
                </h2>
              </div>
              <p className="section-heading__aside">Small steps, meaningful milestones, and room to grow.</p>
            </div>

            <div className="journey-grid">
              <article className="journey-card journey-card--education">
                <div className="journey-card__topline">
                  <span className="journey-card__icon"><GraduationCap aria-hidden="true" size={20} /></span>
                  <span className="section-kicker">EDUCATION</span>
                </div>
                <p className="journey-card__date">{portfolioProfile.education.years}</p>
                <h3>{portfolioProfile.education.degree}</h3>
                <p className="journey-card__institution">{portfolioProfile.education.institution}</p>
                <div className="journey-card__result">
                  <span>Current CGPA</span><strong>{portfolioProfile.education.cgpa}</strong>
                </div>
              </article>

              <article className="journey-card">
                <div className="journey-card__topline">
                  <span className="journey-card__icon"><BriefcaseBusiness aria-hidden="true" size={19} /></span>
                  <span className="section-kicker">EXPERIENCE</span>
                </div>
                <p className="journey-card__date">4-week virtual internship</p>
                <h3>Frontend Development</h3>
                <p className="journey-card__institution">Completed with a certificate of completion and a Letter of Recommendation.</p>
                <div className="journey-card__footer"><span>Professional learning</span><ArrowUpRight aria-hidden="true" size={16} /></div>
              </article>

              <article className="journey-card">
                <div className="journey-card__topline">
                  <span className="journey-card__icon"><Palette aria-hidden="true" size={19} /></span>
                  <span className="section-kicker">LEADERSHIP &amp; ACTIVITIES</span>
                </div>
                {portfolioActivities.map((activity) => (
                  <div className="activity-item" key={activity.organization}>
                    <div><h3>{activity.title}</h3><p>{activity.organization}</p></div>
                    <span>{activity.description}</span>
                  </div>
                ))}
              </article>
            </div>

            <div className="recognition-row">
              <div className="recognition-row__heading">
                <span className="journey-card__icon"><Award aria-hidden="true" size={19} /></span>
                <div><p className="section-kicker">RECOGNITION &amp; EVENTS</p><h3>Show up, take part, keep growing.</h3></div>
              </div>
              <div className="event-list">
                {portfolioEvents.map((event) => (
                  <article className="event-item" key={event.title}>
                    <span className="event-item__marker" />
                    <div><h4>{event.title}</h4><p>{event.detail}</p></div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section page-width" id="contact" aria-labelledby="contact-title">
          <div className="contact-panel">
            <div className="contact-panel__ornament" aria-hidden="true" />
            <div className="contact-panel__copy">
              <p className="section-kicker">05 — LET’S CONNECT</p>
              <h2 id="contact-title">Have an idea in mind?<br /><em>I’d love to hear it.</em></h2>
              <p>Open to conversations, collaborations, and opportunities to keep learning.</p>
              <a className="button button--gold" href={`mailto:${portfolioProfile.email}`}>
                <Mail aria-hidden="true" size={16} /> {portfolioProfile.email}
                <ArrowUpRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="contact-panel__links">
              {portfolioProfile.links.map((link) => (
                <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
                  {link.label === "LinkedIn" ? <Linkedin aria-hidden="true" size={17} /> : <Github aria-hidden="true" size={17} />}
                  {link.label}<ArrowUpRight aria-hidden="true" size={14} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="wordmark" href="#top">INDUSREE <span>V.</span></a>
        <p>Made with curiosity, care &amp; a little bit of gold.</p>
        <a className="back-to-top" href="#top">Back to top <ArrowUpRight aria-hidden="true" size={14} /></a>
      </footer>
    </div>
  );
}
