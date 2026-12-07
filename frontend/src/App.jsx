import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Lock,
  Menu,
  Briefcase,
  Server,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import {
  DEFAULT_THEME,
  EDUCATION,
  EXPERIENCE,
  FEATURED,
  FX_DEFAULT,
  MARQUEE,
  PROFILE,
  PROJECTS,
  SKILLS,
  THEMES,
} from "./data.js";
import { API } from "./api.js";
import {
  useActiveSection,
  useReveal,
  useScrollProgress,
  useTyping,
} from "./hooks.js";
// ----- Styles (order matters: keep effects.css last) -----
import "./styles/Themes.css";
import "./styles/Base.css";
import "./styles/Ui.css";
import "./styles/Nav.css";
import "./styles/Hero.css";
import "./styles/About.css";
import "./styles/Skills.css";
import "./styles/Projects.css";
import "./styles/Journey.css";
import "./styles/Contact.css";
import "./styles/Footer.css";
import "./styles/ThemePanel.css";
import "./styles/Lightbox.css";
import "./styles/Admin.css";
import "./styles/Effects.css";
import ThemePanel from "./components/ThemePanel.jsx";
import Contact from "./components/Contact.jsx";
import Admin from "./components/Admin.jsx";
import Particles from "./components/Particles.jsx";
import CountUp from "./components/CountUp.jsx";
import { GitHubIcon, LinkedInIcon } from "./components/Icons.jsx";

const SECTIONS = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["journey", "Journey"],
  ["contact", "Contact"],
];

const ICONS = {
  code: Code2,
  server: Server,
  database: Database,
  wrench: Wrench,
};

function loadJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("rayyanTheme");
    return THEMES.some((t) => t.id === saved) ? saved : DEFAULT_THEME;
  });
  const [fx, setFx] = useState(() => ({
    ...FX_DEFAULT,
    ...loadJSON("rayyanFx", {}),
  }));
  const [route, setRoute] = useState(window.location.hash);

  // Apply theme and effects to the page
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.dataset.glow = fx.glow;
    root.dataset.glass = fx.glass;
    root.dataset.motion = fx.motion;
    root.dataset.aurora = fx.aurora;
    try {
      localStorage.setItem("rayyanTheme", theme);
      localStorage.setItem("rayyanFx", JSON.stringify(fx));
    } catch {
      /* storage can be blocked */
    }
  }, [theme, fx]);

  useEffect(() => {
    const onHash = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Mouse effects: spotlight on .spot cards, 3D tilt on .tilt, cursor light
  const glowRef = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    let tiltEl = null;
    const resetTilt = (el) => {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    const move = (e) => {
      const glow = glowRef.current;
      if (glow) {
        glow.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
        glow.classList.add("show");
      }
      const t = e.target;
      const card = t.closest?.(".spot");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      const tilt = t.closest?.(".tilt");
      if (tiltEl && tiltEl !== tilt) resetTilt(tiltEl);
      if (tilt && root.dataset.motion !== "off") {
        const r = tilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tilt.style.setProperty("--ry", `${(px * 12).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${(-py * 12).toFixed(2)}deg`);
        tiltEl = tilt;
      } else if (!tilt) {
        tiltEl = null;
      }
    };
    const leave = () => {
      if (tiltEl) resetTilt(tiltEl);
      tiltEl = null;
      glowRef.current?.classList.remove("show");
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  const isAdmin = route === "#admin";

  return (
    <>
      <Particles
        theme={theme}
        enabled={fx.particles === "on" && fx.motion === "on"}
      />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      {isAdmin ? <Admin /> : <Portfolio />}
      <ThemePanel theme={theme} setTheme={setTheme} fx={fx} setFx={setFx} />
    </>
  );
}

function Portfolio() {
  useReveal();
  const progress = useScrollProgress();
  const ids = useMemo(() => SECTIONS.map(([id]) => id), []);
  const active = useActiveSection(ids);
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState(-1);
  const [shot, setShot] = useState(0);
  const [apiOnline, setApiOnline] = useState(null);

  const motionOn = document.documentElement.dataset.motion !== "off";
  const typed = useTyping(PROFILE.roles, motionOn);

  // Small check: is the backend awake?
  useEffect(() => {
    let alive = true;
    fetch(`${API}/health`)
      .then((r) => alive && setApiOnline(r.ok))
      .catch(() => alive && setApiOnline(false));
    return () => {
      alive = false;
    };
  }, []);

  // Keyboard for the screenshot viewer
  useEffect(() => {
    if (lightbox < 0) return;
    const total = FEATURED.shots.length;
    const onKey = (e) => {
      if (e.key === "Escape") setLightbox(-1);
      if (e.key === "ArrowRight") setLightbox((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setLightbox((i) => (i - 1 + total) % total);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const go = (id) => {
    setMenu(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />

      {/* ---------- NAV ---------- */}
      <header className={`nav glass ${progress > 0.004 ? "scrolled" : ""}`}>
        <button
          className="logo"
          onClick={() => go("home")}
          aria-label="Go to top"
        >
          <span className="logo-mark">R</span>
          <span className="logo-text">
            {PROFILE.firstName}
            <i>.dev</i>
          </span>
        </button>

        <nav className={`links ${menu ? "open" : ""}`}>
          {SECTIONS.map(([id, label]) => (
            <button
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => go(id)}
            >
              {label}
            </button>
          ))}
          <a
            className="btn primary sm"
            href={PROFILE.resume}
            target="_blank"
            rel="noreferrer"
          >
            <Download size={15} /> Resume
          </a>
        </nav>

        <button
          className="icon-btn menu-btn"
          onClick={() => setMenu(!menu)}
          aria-label="Menu"
        >
          {menu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <main>
        {/* ---------- HERO ---------- */}
        <section id="home" className="hero">
          <span className="orb o1" aria-hidden="true" />
          <span className="orb o2" aria-hidden="true" />
          <span className="orb o3" aria-hidden="true" />
          <div className="hero-text reveal">
            <span className="pill">
              <span className="dot" /> Open to internships and junior roles
            </span>
            <h1>
              Hi, I am <span className="grad">{PROFILE.name}</span>
            </h1>
            <p className="typing">
              <span>{typed}</span>
              <i className="caret" />
            </p>
            <p className="lead">{PROFILE.intro}</p>
            <div className="cta">
              <button
                className="btn primary pulse"
                onClick={() => go("projects")}
              >
                View my work <ArrowUpRight size={17} />
              </button>
              <button className="btn ghost" onClick={() => go("contact")}>
                Contact me
              </button>
            </div>
            <div className="hero-links">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GitHubIcon />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedInIcon />
              </a>
            </div>
          </div>

          <div className="hero-card-wrap reveal">
            <span className="chip c1 glass">React</span>
            <span className="chip c2 glass">Node.js</span>
            <span className="chip c3 glass">MySQL</span>
            <span className="chip c4 glass">JWT</span>
            <div className="profile-card glass spot tilt">
              <div className="avatar-ring">
                <div className="avatar">R</div>
              </div>
              <h3>{PROFILE.name}</h3>
              <p>{PROFILE.title}</p>
              <ul className="mini-stats">
                {PROFILE.stats.map((s) => (
                  <li key={s.label}>
                    <b>
                      <CountUp value={s.value} />
                    </b>
                    <small>{s.label}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <button
            className="scroll-hint"
            onClick={() => go("about")}
            aria-label="Scroll down"
          >
            <span />
          </button>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE].map((w, i) => (
              <span key={i} className="marquee-chip glass">
                {w}
              </span>
            ))}
          </div>
        </div>

        {/* ---------- ABOUT ---------- */}
        <section id="about" className="section">
          <SectionHead
            kicker="About me"
            title="A builder who likes the full picture"
          />
          <div className="about-grid">
            <div className="about-text reveal">
              {PROFILE.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
              <a
                className="btn ghost"
                href={PROFILE.resume}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={16} /> Download CV
              </a>
            </div>
            <div className="about-stack reveal">
              <div className="stack-card glass spot">
                <h4>How my apps work</h4>
                <div className="flow">
                  <div className="node">
                    <b>React</b>
                    <small>Browser · Vercel</small>
                  </div>
                  <span className="arrow">→</span>
                  <div className="node">
                    <b>Express API</b>
                    <small>Node.js · Railway</small>
                  </div>
                  <span className="arrow">→</span>
                  <div className="node">
                    <b>MySQL</b>
                    <small>TiDB Cloud</small>
                  </div>
                </div>
                <p className="small">
                  Every request carries a JWT token. The API checks the user's
                  role before it touches the database.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- SKILLS ---------- */}
        <section id="skills" className="section">
          <SectionHead kicker="Skills" title="Frontend, backend and database" />
          <div className="skills-grid">
            {SKILLS.map((g, gi) => {
              const Icon = ICONS[g.icon] || Zap;
              return (
                <div
                  key={g.title}
                  className="skill-card glass spot reveal"
                  style={{ "--i": gi }}
                >
                  <span className="ic">
                    <Icon size={22} />
                  </span>
                  <h3>{g.title}</h3>
                  <div className="tags">
                    {g.items.map((s, ti) => (
                      <span key={s} className="tag" style={{ "--t": ti }}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ---------- PROJECTS ---------- */}
        <section id="projects" className="section">
          <SectionHead kicker="Projects" title="Things I have built" />

          <article className="featured glass spot reveal">
            <div className="feat-info">
              <span className="pill sm">{FEATURED.tag}</span>
              <h3>{FEATURED.title}</h3>
              <p>{FEATURED.summary}</p>
              <ul className="ticks">
                {FEATURED.highlights.map((h, hi) => (
                  <li key={h} style={{ "--t": hi }}>
                    {h}
                  </li>
                ))}
              </ul>
              <div className="tags">
                {FEATURED.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <div className="cta">
                {FEATURED.live && (
                  <a
                    className="btn primary"
                    href={FEATURED.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live demo <ExternalLink size={16} />
                  </a>
                )}
                {FEATURED.github && (
                  <a
                    className="btn ghost"
                    href={FEATURED.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <GitHubIcon size={16} /> Code
                  </a>
                )}
              </div>
            </div>

            <div className="feat-gallery">
              <button
                className="shot-main tilt"
                onClick={() => setLightbox(shot)}
                aria-label="Open screenshot"
              >
                <img
                  src={FEATURED.shots[shot].src}
                  alt={FEATURED.shots[shot].title}
                  loading="lazy"
                />
                <span className="shot-cap">{FEATURED.shots[shot].title}</span>
              </button>
              <div className="thumbs">
                {FEATURED.shots.map((s, i) => (
                  <button
                    key={s.title}
                    className={`thumb ${i === shot ? "active" : ""}`}
                    onClick={() => setShot(i)}
                    aria-label={s.title}
                  >
                    <img src={s.src} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </article>

          <div className="proj-grid">
            {PROJECTS.map((p, pi) => (
              <article
                key={p.title}
                className="proj-card glass spot reveal"
                style={{ "--i": pi }}
              >
                <span className="pill sm">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="tags">
                  {p.tech.map((t, ti) => (
                    <span key={t} className="tag" style={{ "--t": ti }}>
                      {t}
                    </span>
                  ))}
                </div>
                {(p.live || p.github) && (
                  <div className="links-row">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer">
                        Live <ExternalLink size={14} />
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <GitHubIcon size={14} /> Code
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* ---------- JOURNEY ---------- */}
        <section id="journey" className="section">
          <SectionHead kicker="Journey" title="Work and education" />
          <div className="journey-grid">
            <Timeline
              title="Experience"
              icon={<Briefcase size={18} />}
              items={EXPERIENCE}
            />
            <Timeline
              title="Education"
              icon={<GraduationCap size={18} />}
              items={EDUCATION}
            />
          </div>
        </section>

        {/* ---------- CONTACT ---------- */}
        <section id="contact" className="section">
          <SectionHead
            kicker="Contact"
            title="Let us build something together"
          />
          <Contact />
        </section>
      </main>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <span>
          © {new Date().getFullYear()} {PROFILE.name}. Built with React, Node.js
          and TiDB.
        </span>
        <span className="footer-right">
          <span
            className={`api-dot ${apiOnline === null ? "wait" : apiOnline ? "up" : "down"}`}
          />
          {apiOnline === null
            ? "Checking server"
            : apiOnline
              ? "Server online"
              : "Server offline"}
          <a href="#admin" className="lock" aria-label="Admin">
            <Lock size={13} />
          </a>
        </span>
      </footer>

      {/* ---------- LIGHTBOX ---------- */}
      {lightbox >= 0 && (
        <div
          className="lightbox"
          onClick={() => setLightbox(-1)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="lb-btn lb-close"
            onClick={() => setLightbox(-1)}
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <button
            className="lb-btn lb-prev"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox(
                (lightbox - 1 + FEATURED.shots.length) % FEATURED.shots.length,
              );
            }}
            aria-label="Previous"
          >
            <ChevronLeft size={26} />
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img
              src={FEATURED.shots[lightbox].src}
              alt={FEATURED.shots[lightbox].title}
            />
            <figcaption>
              {FEATURED.shots[lightbox].title} · {lightbox + 1} /{" "}
              {FEATURED.shots.length}
            </figcaption>
          </figure>
          <button
            className="lb-btn lb-next"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((lightbox + 1) % FEATURED.shots.length);
            }}
            aria-label="Next"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </>
  );
}

function SectionHead({ kicker, title }) {
  return (
    <div className="section-head reveal">
      <span className="kicker">{kicker}</span>
      <h2>{title}</h2>
    </div>
  );
}

function Timeline({ title, icon, items }) {
  return (
    <div className="timeline reveal">
      <h3 className="tl-title">
        <span className="ic sm">{icon}</span> {title}
      </h3>
      {items.map((it) => (
        <div key={it.role} className="tl-item glass spot">
          <div className="tl-top">
            <b>{it.role}</b>
            <span className="tl-time">{it.time}</span>
          </div>
          <div className="tl-place">{it.place}</div>
          <ul>
            {it.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
