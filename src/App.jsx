import React, { useEffect } from "react";
import { Routes, Route, Link, Outlet, useNavigate } from "react-router-dom";
import About from "./About.jsx"; // external About page
import Products from "./Products.jsx";
import Contacts from "./Contacts.jsx";

/* Utilities */
const isReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Minimal hook for JSX-only responsiveness (no CSS changes) */
function useMediaQuery(query) {
  const [matches, setMatches] = React.useState(false);
  React.useEffect(() => {
    let mql = window.matchMedia(query);
    const onChange = (e) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener?.("change", onChange, { passive: true });
    return () => mql.removeEventListener?.("change", onChange);
  }, [query]);
  return matches;
}

const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeCuCsPOq0O-npNmHzcfkZ6O_rZvSxNIof9zznbvr426cUm0g/viewform?usp=header";

/* Hamburger menu (top-right popout) */
function MenuButton() {
  const [open, setOpen] = React.useState(false);
  const boxRef = React.useRef(null);
  const btnRef = React.useRef(null);
  const navigate = useNavigate();

  // Close on ESC and outside click
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => {
      if (!boxRef.current || !btnRef.current) return;
      if (!boxRef.current.contains(e.target) && !btnRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey, { passive: true });
    window.addEventListener("pointerdown", onClick, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  // Focus first link when opening
  React.useEffect(() => {
    if (!open) return;
    const firstLink = boxRef.current?.querySelector("a,button");
    firstLink && firstLink.focus();
  }, [open]);

  const nav = (path) => () => {
    setOpen(false);
    navigate(path); // SPA navigation
  };

  const boxStyle = {
    position: "fixed",
    top: 14,
    right: 14,
    zIndex: 10001, // above toggle
    background: "rgba(6,20,22,0.88)",
    border: "1px solid rgba(0,255,222,0.18)",
    borderRadius: 12,
    boxShadow: "0 18px 45px rgba(0,0,0,0.45), 0 8px 24px rgba(0,255,222,0.12) inset",
    padding: "10px 12px",
    width: 220,
    transform: open ? "translateY(0) scale(1)" : "translateY(-8px) scale(0.98)",
    opacity: open ? 1 : 0,
    pointerEvents: open ? "auto" : "none",
    transition: "opacity 160ms ease, transform 160ms ease",
    backdropFilter: "blur(6px)",
  };

  const itemBase = {
    display: "block",
    width: "100%",
    textAlign: "left",
    padding: "10px 8px",
    borderRadius: 8,
    color: "#ccfff7",
    background: "transparent",
    border: "none",
    lineHeight: 1.3,
    outline: "none",
    cursor: "pointer",
    font: "inherit",
    textDecoration: "none",
  };

  const onFocus = (e) => {
    e.currentTarget.style.background = "rgba(0,255,222,0.12)";
    e.currentTarget.style.boxShadow = "0 0 0 1px rgba(0,255,222,0.22) inset";
  };
  const onBlur = (e) => {
    e.currentTarget.style.background = "transparent";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <>
      <button
        ref={btnRef}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mini-menu"
        onClick={() => setOpen((v) => !v)}
        style={{
          position: "fixed",
          top: 14,
          right: 14,
          zIndex: 10000,
          width: 42,
          height: 42,
          borderRadius: 10,
          border: "1px solid rgba(0,255,222,0.18)",
          background: "rgba(6,20,22,0.72)",
          color: "#ccfff7",
          display: "grid",
          placeItems: "center",
          boxShadow: "0 10px 26px rgba(0,0,0,0.35)",
          cursor: "pointer",
          WebkitTapHighlightColor: "transparent",
          pointerEvents: open ? "none" : "auto", // prevent overlaying clicks when menu is open
        }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="currentColor"
            d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <nav id="mini-menu" ref={boxRef} role="menu" aria-label="Main navigation" style={boxStyle}>
        <Link to="/" role="menuitem" style={itemBase} onFocus={onFocus} onBlur={onBlur} onClick={() => setOpen(false)}>
          Home
        </Link>
        <Link to="/about" role="menuitem" style={itemBase} onFocus={onFocus} onBlur={onBlur} onClick={() => setOpen(false)}>
          About us
        </Link>
        <Link to="/products" role="menuitem" style={itemBase} onFocus={onFocus} onBlur={onBlur} onClick={() => setOpen(false)}>
          Products
        </Link>
        <Link to="/contact" role="menuitem" style={itemBase} onFocus={onFocus} onBlur={onBlur} onClick={() => setOpen(false)}>
          Contact us
        </Link>
      </nav>
    </>
  );
}

/* Webinar panel (unchanged visuals, passive key handler) */
function WebinarPanel() {
  const STRIPE_URL = "https://checkout.stripe.com/pay/your_checkout_id";
  const [state, setState] = React.useState("entering");

  useEffect(() => {
    const t = window.setTimeout(() => setState("open"), 560);
    const onKey = (e) => {
      if (e.key === "Escape") setState("closed");
    };
    window.addEventListener("keydown", onKey, { passive: true });
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const open = () => {
    setState("entering");
    window.setTimeout(() => setState("open"), 560);
  };
  const close = () => setState("closed");

  return (
    <>
      <button
        aria-label="Open webinar panel"
        className={`webinar-tab ${state !== "closed" ? "hide" : ""}`}
        onClick={open}
      >
        Join the webinar
      </button>

      <aside
        className={`webinar ${state}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="webinar-title"
        style={{ pointerEvents: state === "open" ? "auto" : "none" }}
      >
        <div className="webinar-inner">
          <h3 id="webinar-title" className="webinar-title">Join The Webinar</h3>

          <p className="webinar-copy">
            This is an invitation-only webinar hosted by founding partner Anwin & team, 
            focused on the system and workflows that drive consistent trading decisions—not a course or theory session.
          </p>
          <p>If the current slot is full, join the waitlist to get early access to the next sessions.</p>

          <a className="webinar-cta" href={STRIPE_URL} target="_blank" rel="noopener noreferrer">
            Reserve your slot
          </a>

          <button className="webinar-close" aria-label="Close" onClick={close}>✕</button>
        </div>
      </aside>
    </>
  );
}

/* Particle field optimized */
function ParticleField({ count = 180, mobileCount = 90 }) {
  useEffect(() => {
    if (isReduced()) return;

    const root = document.querySelector(".particles");
    if (!root) return;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

    const area = (vw * vh) / 100000;
    const cap = Math.min(220, Math.floor(area * (isMobile ? 5 : 8)));
    const COUNT = Math.min(cap, Math.round((isMobile ? mobileCount : count) * (dpr > 1 ? 0.8 : 1)));

    if (root.dataset.seeded === "1") return;

    const frag = document.createDocumentFragment();
    for (let i = 0; i < COUNT; i++) {
      const d = document.createElement("span");
      d.className = "dot";
      d.style.left = (Math.random() * 100).toFixed(2) + "vw";
      d.style.top = (Math.random() * 100).toFixed(2) + "vh";
      const size = (1 + Math.random() * 2).toFixed(2);
      d.style.width = size + "px";
      d.style.height = size + "px";
      d.style.animationDelay = (Math.random() * 8).toFixed(2) + "s";
      d.style.animationDuration = (7 + Math.random() * 8).toFixed(2) + "s";
      d.style.opacity = (0.55 + Math.random() * 0.35).toFixed(2);
      if (Math.random() < 0.4) d.dataset.alt = "1";
      frag.appendChild(d);
    }
    root.appendChild(frag);
    root.dataset.seeded = "1";

    let raf = 0;
    let t0 = performance.now();
    const drift = () => {
      raf = requestAnimationFrame(drift);
      const t = performance.now() - t0;
      if (t > 300) {
        t0 = performance.now();
        const dots = root.querySelectorAll(".dot");
        for (let i = 0; i < dots.length; i += 12) {
          const el = dots[i];
          const o = 0.55 + Math.random() * 0.35;
          el.style.opacity = o.toFixed(2);
        }
      }
    };
    raf = requestAnimationFrame(drift);

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [count, mobileCount]);

  return null;
}

/* Shared IO */
const sharedIO = (() => {
  let ioReveal, ioLine;
  return {
    reveal(cb) {
      if (!ioReveal) {
        ioReveal = new IntersectionObserver(
          (entries, obs) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                cb(e.target);
                obs.unobserve(e.target);
              }
            }
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
        );
      }
      return ioReveal;
    },
    line(cb) {
      if (!ioLine) {
        ioLine = new IntersectionObserver(
          (entries, obs) => {
            for (const e of entries) {
              if (e.isIntersecting) {
                cb(e.target);
                obs.unobserve(e.target);
              }
            }
          },
          { rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
        );
      }
      return ioLine;
    },
  };
})();

/* Reveals */
function useFadeInOnScroll() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    const io = sharedIO.reveal((el) => el.classList.add("in"));
    const id = requestAnimationFrame(() => {
      els.forEach((el) => io.observe(el));
    });
    return () => cancelAnimationFrame(id);
  }, []);
}
function useFadeOnce() {
  useEffect(() => {
    const lines = document.querySelectorAll(".reveal-line");
    if (!lines.length) return;
    const io = sharedIO.line((el) => el.classList.add("in"));
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
    const cancel = idle(() => {
      lines.forEach((el) => io.observe(el));
    });
    return () => {
      if (typeof cancel === "number") clearTimeout(cancel);
    };
  }, []);
}

/* Sections */
function FeaturesSection() {
  useFadeInOnScroll();
  return (
    <section className="features-wrap" aria-label="Product features">
      <div className="features-inner">
        <div className="features-left">
          <p className="lead reveal">
            We solved what others are still calculating—your financial future, reconstructed.
          </p>
          <p className="lead reveal delay-1">
            Sit tight! Patience. Silent Edge works in silence, launches with impact.
          </p>
        </div>

        <div className="features-grid">
          <article className="feature-card reveal">
            <div className="f-icon" aria-hidden="true">📊</div>
            <h4 className="f-title">Data‑Driven Decisions</h4>
            <p className="f-desc">Zero emotional interference</p>
          </article>

          <article className="feature-card reveal delay-1">
            <div className="f-icon" aria-hidden="true">⏱️</div>
            <h4 className="f-title">Precision Timing</h4>
            <p className="f-desc">Optimized execution when it counts</p>
          </article>

          <article className="feature-card reveal delay-2">
            <div className="f-icon" aria-hidden="true">🏆</div>
            <h4 className="f-title">Proven Results</h4>
            <p className="f-desc">Performance over theory</p>
          </article>

          <article className="feature-card reveal delay-3">
            <div className="f-icon" aria-hidden="true">🛡️</div>
            <h4 className="f-title">Smart Risk Management</h4>
            <p className="f-desc">Protected growth, maximized returns</p>
          </article>
        </div>
      </div>
    </section>
  );
}

function AccessSection() {
  useFadeOnce();

  const openForm = () =>
    window.open(FORM_URL, "_blank", "noopener,noreferrer");

  return (
    <section className="access-wrap" aria-label="Early access">
      <div className="access-inner">
        <p className="access-line reveal-line">
          While others guess, you'll know.
        </p>
        <p className="access-line reveal-line delay-1">
          The advantage is here.
        </p>
        <p className="access-line reveal-line delay-2">
          Be the First to Access Silent Edge.
        </p>

        <button className="cta" onClick={openForm}>
          REGISTER NOW
        </button>
      </div>
    </section>
  );
}

/* Footer */
function SiteFooter() {
  const isMobile = useMediaQuery("(max-width: 720px)");

  const rowStyle = React.useMemo(() => ({
    display: "flex",
    alignItems: "center",
    justifyContent: isMobile ? "center" : "space-between",
    gap: isMobile ? 12 : 16,
    padding: isMobile ? "12px 14px" : "14px 16px",
    maxWidth: 1100,
    margin: "0 auto",
    flexWrap: "wrap",
  }), [isMobile]);

  return (
    <footer className="footer">
      <div className="footer-inner" role="contentinfo" aria-label="Site footer" style={rowStyle}>
        {isMobile ? (
          <>
            <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
              <div className="footer-brand">
                <img
                  src="https://iili.io/Kh7cDHG.png"
                  alt="Silent Equity"
                  className="footer-logo"
                  width="160"
                  height="40"
                  loading="lazy"
                />
              </div>
            </div>

            <nav className="footer-social" aria-label="Social links" style={{ display: "flex", gap: 10 }}>
              <a
                href="https://x.com/silent_equity?s=21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on X"
                className="social-btn"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"
                  />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/thesilentequity?igsh=MW15eGZ6NWZqanNpdA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="social-btn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm6 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
                  />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@SilentEquity10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="social-btn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M23.5 7.2a4 4 0 0 0-2.8-2.8C18.9 4 12 4 12 4s-6.9 0-8.7.4a4 4 0 0 0 .5 7.2 41 41 0 0 0 0 12a41 41 0 0 0 .5 4.8 4 4 0 0 0 2.8 2.8C5.1 20 12 20 12 20s6.9 0 8.7-.4a4 4 0 0 0 2.8-2.8A41 41 0 0 0 24 12a41 41 0 0 0-.5-4.8zM9.8 15.3V8.7L15.6 12l-5.8 3.3z"
                  />
                </svg>
              </a>
            </nav>
          </>
        ) : (
          <>
            <address className="footer-address" aria-label="Address" style={{ minWidth: 220, textAlign: "left" }}>
              <div>11 Regent Street</div>
              <div>Leeds, United Kingdom</div>
            </address>

            <div className="footer-brand" style={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <img
                src="https://iili.io/Kh7cDHG.png"
                alt="Silent Equity"
                className="footer-logo"
                width="160"
                height="40"
                loading="lazy"
              />
            </div>

            <nav className="footer-social" aria-label="Social links" style={{ display: "flex", gap: 10 }}>
              <a
                href="https://x.com/silent_equity?s=21"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on X"
                className="social-btn"
              >
                <svg viewBox="0 0 16 16" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"
                  />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/thesilentequity?igsh=MW15eGZ6NWZqanNpdA%3D%3D"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="social-btn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 3.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11zm6 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"
                  />
                </svg>
              </a>

              <a
                href="https://www.youtube.com/@SilentEquity10"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="social-btn"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="social-ico">
                  <path
                    fill="currentColor"
                    d="M23.5 7.2a4 4 0 0 0-2.8-2.8C18.9 4 12 4 12 4s-6.9 0-8.7.4a4 4 0 0 0 .5 7.2 41 41 0 0 0 0 12a41 41 0 0 0 .5 4.8 4 4 0 0 0 2.8 2.8C5.1 20 12 20 12 20s6.9 0 8.7-.4a4 4 0 0 0 2.8-2.8A41 41 0 0 0 24 12a41 41 0 0 0-.5-4.8zM9.8 15.3V8.7L15.6 12l-5.8 3.3z"
                  />
                </svg>
              </a>
            </nav>
          </>
        )}
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Silent Equity
      </div>
    </footer>
  );
}

/* Root layout: shared chrome + Outlet for pages */
function RootLayout() {
  return (
    <main className="page">
      {/* Background particles must not catch clicks */}
      <div className="particles" aria-hidden="true" style={{ pointerEvents: "none" }} />
      <ParticleField count={200} mobileCount={90} />

      {/* Header */}
      <header className="nav" role="banner">
        <div className="brand">
          <Link to="/" aria-label="Go to home" style={{ display: "inline-block" }}>
            <img
              src="https://iili.io/Kh7cDHG.png"
              alt="Silent Equity logo"
              className="brand-logo"
              width="120"
              height="32"
              loading="eager"
            />
          </Link>
        </div>
      </header>

      {/* Hamburger and panel live inside Router context */}
      <MenuButton />
      <WebinarPanel />

      {/* Render current page */}
      <Outlet />

      {/* Shared footer */}
      <SiteFooter />
    </main>
  );
}

/* Pages (content only; layout wraps them) */
function HomePage() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);
  const handleJoin = () => window.open(FORM_URL, "_blank", "noopener,noreferrer");
  return (
    <>
      <section className="hero" role="region" aria-label="Hero">
        <h1 className="title gymbrand">
          NO FAKE HYPE <br /> NO GUESSING
        </h1>
        <button className="cta" onClick={handleJoin}>JOIN THE WAITLIST</button>
        <p className="subtext">Programs launching soon. Get early access updates.</p>
      </section>
      <FeaturesSection />
      <AccessSection />
    </>
  );
}

function ProductsPage() {
  return (
    <>
      <section className="hero" role="region" aria-label="Products">
        <h1 className="title">Products</h1>
        <p className="subtext">Upcoming programs and tools.</p>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <section className="hero" role="region" aria-label="Contact">
        <h1 className="title">Contact Us</h1>
        <p className="subtext">Write to the team for access and support.</p>
      </section>
    </>
  );
}

/* Routes */
export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="contact" element={<Contacts />} />
      </Route>
    </Routes>
  );
}
