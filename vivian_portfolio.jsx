import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Projects", "Services", "Contact"];

const SKILLS = [
  { name: "React / Next.js", level: 90 },
  { name: "HTML5 / CSS3", level: 100 },
  { name: "JavaScript / TypeScript", level: 85 },
  { name: "Node.js", level: 78 },
  { name: "Python", level: 72 },
  { name: "Figma / UI Design", level: 80 },
  { name: "JSON / REST APIs", level: 88 },
  { name: "GitHub / Version Control", level: 85 },
];

const SKILL_TAGS = ["React","CSS","JavaScript","TypeScript","Node.js","HTML5","Python","Figma","JSON","GitHub","AI Integration","Web Application"];

const PROJECTS = [
  {
    title: "CareConnect Healthcare Platform",
    category: "Health-Tech · Full-Stack",
    date: "Feb 2025 – Present",
    desc: "A comprehensive health-tech solution improving healthcare accessibility and digital workflow management. Built dashboard structures, patient booking UIs, appointment workflows, and data organization systems.",
    tech: ["React","Next.js","Node.js","Dashboard"],
    color: "#00ff88",
    icon: "🏥",
  },
  {
    title: "Tucker E-Commerce Store",
    category: "E-Commerce · Full-Stack",
    date: "Aug 2024 – Oct 2024",
    desc: "A fashion and lifestyle e-commerce platform for clothes, shoes, and accessories. Implemented responsive storefront pages, product display systems, shopping cart workflows, and customer-focused UX.",
    tech: ["React","Redux","CSS","Bootstrap"],
    color: "#00d4ff",
    icon: "🛍️",
  },
  {
    title: "RegDesk Management System",
    category: "SaaS · Full-Stack",
    date: "May 2023 – Aug 2023",
    desc: "A regulation and administrative management platform streamlining workflow organization, structured record management, and operational tracking. Includes frontend interfaces, backend logic, and dashboard analytics.",
    tech: ["Node.js","React","Database","REST API"],
    color: "#a855f7",
    icon: "📊",
  },
  {
    title: "Discipline Tracker App",
    category: "Productivity · Full-Stack",
    date: "Feb 2024 – Apr 2024",
    desc: "A student-focused productivity and discipline tracking application. Developed tracking workflows, progress dashboards, habit monitoring tools, and user-centered interfaces for accountability and consistency.",
    tech: ["React","JavaScript","CSS","Node.js"],
    color: "#f59e0b",
    icon: "📈",
  },
  {
    title: "The Campus Church Website",
    category: "Church Website · Design",
    date: "Jan 2023 – Present",
    desc: "Designed and developed the full church landing page and website. Structured content sections for programs and events, created weekly flyers and digital media, maintained consistent branding for 2+ years.",
    tech: ["HTML","CSS","JavaScript","Figma"],
    color: "#ec4899",
    icon: "⛪",
  },
  {
    title: "SIDS Business Platform",
    category: "Business · Frontend",
    date: "Apr 2026",
    desc: "A business platform helping users secure global opportunities with confidence. Built responsive business pages, structured service presentations, and user-friendly workflows to improve digital credibility.",
    tech: ["React","CSS","Responsive"],
    color: "#06b6d4",
    icon: "🌍",
  },
  {
    title: "Morre Architecture Landing Page",
    category: "Landing Page · Frontend",
    date: "May 2026",
    desc: "A modern landing page for an architecture-focused brand. Focused on responsive layouts, clean user interfaces, visual presentation, and optimized frontend performance for a professional digital brand experience.",
    tech: ["React","CSS","Animations"],
    color: "#84cc16",
    icon: "🏛️",
  },
  {
    title: "NixaWear E-Commerce Site",
    category: "Fashion E-Commerce",
    date: "2023",
    desc: "Built a responsive e-commerce site for NixaWear fashion brand. Implemented product catalog, cart, and checkout flows using React.js and Redux, styled with Bootstrap CSS for a polished storefront.",
    tech: ["React","Redux","Bootstrap","CSS"],
    color: "#f97316",
    icon: "👗",
  },
];

const SERVICES = [
  { icon: "", title: "Landing Pages", desc: "High-converting, visually stunning landing pages that turn visitors into clients." },
  { icon: "", title: "E-Commerce Websites", desc: "Full-featured online stores with smooth checkout, product management, and great UX." },
  { icon: "", title: "UI/UX Implementation", desc: "Transforming designs into pixel-perfect, interactive, responsive interfaces." },
  { icon: "", title: "Full-Stack Development", desc: "End-to-end web applications from database architecture to polished frontend." },
  { icon: "", title: "Health-Tech Solutions", desc: "Telemedicine platforms, patient portals, and health data dashboards." },
  { icon: "", title: "Portfolio Websites", desc: "Premium personal portfolios for creatives, professionals, and businesses." },
  { icon: "", title: "Church & NGO Websites", desc: "Welcoming, information-rich sites for community organizations." },
  { icon: "", title: "Graphic & Flyer Design", desc: "Consistent brand visuals, event flyers, and digital media content." },
];

const STATS = [
  { value: 32, label: "Projects Completed", suffix: "+" },
  { value: 521, label: "Hours Delivered", suffix: "" },
  { value: 3, label: "Years Experience", suffix: "+" },
  { value: 100, label: "Client Satisfaction", suffix: "%" },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedCounter({ target, suffix = "", active }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(start);
    }, 24);
    return () => clearInterval(timer);
  }, [active, target]);
  return <span>{count}{suffix}</span>;
}

function SkillBar({ name, level, visible }) {
  return (
    <div style={{ marginBottom: "1.2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ color: "#e2e8f0", fontFamily: "'Syne', sans-serif", fontSize: "0.85rem", fontWeight: 600 }}>{name}</span>
        <span style={{ color: "#00ff88", fontSize: "0.8rem", fontWeight: 700 }}>{level}%</span>
      </div>
      <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: "99px", height: "6px", overflow: "hidden" }}>
        <div style={{
          width: visible ? `${level}%` : "0%",
          height: "100%",
          background: "linear-gradient(90deg, #00ff88, #00d4ff)",
          borderRadius: "99px",
          transition: "width 1.4s cubic-bezier(.4,0,.2,1)",
          boxShadow: "0 0 12px #00ff8877",
        }} />
      </div>
    </div>
  );
}

export default function Portfolio() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const [aboutRef, aboutVisible] = useInView();
  const [skillsRef, skillsVisible] = useInView();
  const [statsRef, statsVisible] = useInView();
  const [projectsRef, projectsVisible] = useInView();
  const [servicesRef, servicesVisible] = useInView();
  const [contactRef, contactVisible] = useInView();

  useEffect(() => {
    setTimeout(() => setHeroLoaded(true), 200);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveNav(id);
  };

  const handleSend = () => {
    setSent(true);
    setTimeout(() => setSent(false), 3500);
    setContactForm({ name: "", email: "", subject: "", message: "" });
  };

  const styles = {
    root: {
      background: "#030a06",
      color: "#e2e8f0",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      minHeight: "100vh",
      overflowX: "hidden",
    },
    nav: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: scrolled ? "0.7rem 3rem" : "1.2rem 3rem",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: scrolled ? "rgba(3,10,6,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(0,255,136,0.08)" : "none",
      transition: "all 0.4s ease",
    },
    logo: {
      fontFamily: "'Syne', sans-serif",
      fontWeight: 800,
      fontSize: "1.4rem",
      color: "#00ff88",
      letterSpacing: "-0.02em",
      cursor: "pointer",
    },
    navLinks: {
      display: "flex",
      gap: "2.2rem",
      listStyle: "none",
      margin: 0,
      padding: 0,
    },
    navLink: (active) => ({
      color: active ? "#00ff88" : "rgba(255,255,255,0.7)",
      cursor: "pointer",
      fontSize: "0.88rem",
      fontWeight: 500,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      transition: "color 0.2s",
      borderBottom: active ? "1px solid #00ff88" : "1px solid transparent",
      paddingBottom: "2px",
    }),
    hero: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      position: "relative",
      overflow: "hidden",
      paddingTop: "80px",
    },
    heroContent: {
      position: "relative",
      zIndex: 2,
      maxWidth: "700px",
      padding: "0 3rem",
      opacity: heroLoaded ? 1 : 0,
      transform: heroLoaded ? "translateY(0)" : "translateY(40px)",
      transition: "all 1s cubic-bezier(.4,0,.2,1) 0.2s",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      background: "rgba(0,255,136,0.08)",
      border: "1px solid rgba(0,255,136,0.25)",
      borderRadius: "99px",
      padding: "6px 16px",
      fontSize: "0.78rem",
      color: "#00ff88",
      fontWeight: 600,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      marginBottom: "1.5rem",
    },
    h1: {
      fontFamily: "'Syne', sans-serif",
      fontSize: "clamp(2.8rem, 6vw, 5rem)",
      fontWeight: 800,
      lineHeight: 1.05,
      margin: "0 0 1rem",
      background: "linear-gradient(135deg, #ffffff 30%, #00ff88 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    tagline: {
      fontSize: "1.15rem",
      color: "rgba(255,255,255,0.6)",
      lineHeight: 1.7,
      marginBottom: "2.5rem",
      maxWidth: "520px",
    },
    btnRow: {
      display: "flex",
      gap: "1rem",
      flexWrap: "wrap",
    },
    btnPrimary: {
      background: "linear-gradient(135deg, #00ff88, #00d4ff)",
      color: "#030a06",
      border: "none",
      borderRadius: "8px",
      padding: "14px 32px",
      fontWeight: 700,
      fontSize: "0.92rem",
      cursor: "pointer",
      letterSpacing: "0.03em",
      transition: "transform 0.2s, box-shadow 0.2s",
      boxShadow: "0 0 30px rgba(0,255,136,0.3)",
    },
    btnOutline: {
      background: "transparent",
      color: "#00ff88",
      border: "1.5px solid rgba(0,255,136,0.5)",
      borderRadius: "8px",
      padding: "14px 32px",
      fontWeight: 700,
      fontSize: "0.92rem",
      cursor: "pointer",
      letterSpacing: "0.03em",
      transition: "all 0.2s",
    },
    section: (visible) => ({
      padding: "100px 3rem",
      maxWidth: "1200px",
      margin: "0 auto",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(50px)",
      transition: "all 0.9s cubic-bezier(.4,0,.2,1)",
    }),
    sectionLabel: {
      fontSize: "0.72rem",
      fontWeight: 700,
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      color: "#00ff88",
      marginBottom: "0.6rem",
    },
    sectionTitle: {
      fontFamily: "'Syne', sans-serif",
      fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
      fontWeight: 800,
      color: "#fff",
      marginBottom: "1rem",
      lineHeight: 1.2,
    },
    card: {
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: "16px",
      padding: "2rem",
      backdropFilter: "blur(10px)",
      transition: "all 0.3s ease",
    },
    input: {
      width: "100%",
      background: "rgba(255,255,255,0.04)",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "10px",
      padding: "14px 18px",
      color: "#e2e8f0",
      fontSize: "0.9rem",
      outline: "none",
      boxSizing: "border-box",
      fontFamily: "'DM Sans', sans-serif",
      transition: "border-color 0.2s",
    },
  };

  return (
    <div style={styles.root}>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />

      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}
        ::-webkit-scrollbar-track{background:#030a06}
        ::-webkit-scrollbar-thumb{background:#00ff8844;border-radius:99px}
        @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}50%{transform:translateY(-18px) rotate(3deg)}}
        @keyframes pulse-ring{0%{transform:scale(1);opacity:0.6}100%{transform:scale(1.6);opacity:0}}
        @keyframes grid-move{0%{transform:translateY(0)}100%{transform:translateY(60px)}}
        @keyframes spin-slow{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
        @keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
        .btn-primary:hover{transform:translateY(-2px) scale(1.03);box-shadow:0 0 50px rgba(0,255,136,0.5)!important}
        .btn-outline:hover{background:rgba(0,255,136,0.08);border-color:#00ff88!important}
        .proj-card:hover{border-color:var(--accent)!important;transform:translateY(-6px);box-shadow:0 20px 60px rgba(0,0,0,0.4)!important}
        .svc-card:hover{border-color:rgba(0,255,136,0.4)!important;background:rgba(0,255,136,0.05)!important;transform:translateY(-4px)}
        .nav-link-item:hover{color:#00ff88!important}
        .input-field:focus{border-color:rgba(0,255,136,0.5)!important;background:rgba(0,255,136,0.04)!important}
        @media(max-width:768px){
          .nav-desktop{display:none!important}
          .mobile-menu-btn{display:flex!important}
          .hero-content{padding:0 1.5rem!important}
          .section-pad{padding:70px 1.5rem!important}
          .grid-2{grid-template-columns:1fr!important}
          .grid-3{grid-template-columns:1fr!important}
          .stats-grid{grid-template-columns:repeat(2,1fr)!important}
          .projects-grid{grid-template-columns:1fr!important}
        }
      `}</style>

      {/* NAV */}
      <nav style={styles.nav}>
        <div style={styles.logo} onClick={() => scrollTo("Home")}>VIVIAN<span style={{ color: "#00d4ff" }}>.</span></div>
        <ul style={styles.navLinks} className="nav-desktop">
          {NAV_LINKS.map(l => (
            <li key={l} style={styles.navLink(activeNav === l)} className="nav-link-item" onClick={() => scrollTo(l)}>{l}</li>
          ))}
        </ul>
        <button onClick={() => scrollTo("Contact")} className="btn-primary" style={{ ...styles.btnPrimary, padding: "10px 22px", fontSize: "0.82rem" }}>
          Hire Me →
        </button>
      </nav>

      {/* HERO */}
      <section id="home" style={styles.hero}>
        {/* Animated BG */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {/* Grid */}
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: "linear-gradient(rgba(0,255,136,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,136,0.04) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            animation: "grid-move 8s linear infinite",
          }} />
          {/* Glow orbs */}
          <div style={{ position: "absolute", top: "20%", right: "10%", width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)", animation: "float 7s ease-in-out infinite" }} />
          <div style={{ position: "absolute", bottom: "10%", left: "5%", width: "300px", height: "300px", borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", animation: "float 9s ease-in-out infinite 2s" }} />
          {/* Ring */}
          <div style={{ position: "absolute", top: "15%", right: "15%", width: "400px", height: "400px", borderRadius: "50%", border: "1px solid rgba(0,255,136,0.08)", animation: "spin-slow 30s linear infinite" }}>
            <div style={{ position: "absolute", top: "-4px", left: "50%", width: "8px", height: "8px", borderRadius: "50%", background: "#00ff88", boxShadow: "0 0 15px #00ff88" }} />
          </div>
        </div>

        <div style={styles.heroContent} className="hero-content">
          <div style={styles.badge}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#00ff88", display: "inline-block", boxShadow: "0 0 8px #00ff88", animation: "blink 2s ease-in-out infinite" }} />
            Available for freelance projects
          </div>
          <h1 style={styles.h1}>Vivian Oguejiofor C.</h1>
          <p style={{ ...styles.tagline, fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.4rem", color: "rgba(255,255,255,0.85)", marginBottom: "0.8rem" }}>
            Full-Stack Developer & Digital Creator
          </p>
          <p style={styles.tagline}>
            I build modern, scalable web applications and clean, high-performing interfaces that solve real business problems and deliver measurable results for clients worldwide.         </p>
          <div style={styles.btnRow}>
            <button className="btn-primary" style={styles.btnPrimary} onClick={() => scrollTo("Projects")}>View Projects →</button>
            <button className="btn-outline" style={styles.btnOutline} onClick={() => scrollTo("Contact")}>Hire Me</button>
          </div>
          <div style={{ marginTop: "3rem", display: "flex", gap: "2rem", flexWrap: "wrap" }}>
            {[["React","Next.js","Node.js","TypeScript"].map(t => (
              <span key={t} style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.18)", borderRadius: "6px", padding: "4px 12px", fontSize: "0.75rem", color: "#00ff88", fontWeight: 600 }}>{t}</span>
            ))]}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ background: "rgba(255,255,255,0.015)", padding: "0" }}>
        <div ref={aboutRef} style={{ ...styles.section(aboutVisible), maxWidth: "1200px" }} className="section-pad">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", alignItems: "center" }} className="grid-2">
            <div>
              <div style={styles.sectionLabel}>About Me</div>
              <h2 style={styles.sectionTitle}>Building the web,<br />one project at a time.</h2>
              <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "1.2rem", fontSize: "0.95rem" }}>
                Hi, I'm <strong style={{ color: "#00ff88" }}>Vivian Oguejiofor Chinwendu</strong> — aa Web Developer focused on building clean, modern, and high-performing websites and web applications that help businesses grow and operate more efficiently.
              </p>
              <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.85, marginBottom: "1.2rem", fontSize: "0.95rem" }}>
                I have built and delivered real-world projects including e-commerce websites for clothing businesses, student discipline tracking systems, registration platforms, and productivity tools like CareConnect and Rank Desk. Each project is designed with a strong focus on usability, performance, and real business value.              </p>
              <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.85, fontSize: "0.95rem" }}>
                I specialize in turning ideas into fully functional digital products with clean UI, responsive design, and scalable architecture. I also work closely with clients to understand requirements clearly and deliver solutions that match their goals.              </p>
             <p style={{ color: "rgba(255,255,255,0.65)", lineHeight: 1.85, fontSize: "0.95rem" }}>
                If you’re looking for a reliable developer who builds professional, user-friendly, and result-driven web solutions, I’m ready to help bring your idea to life.          </p>    
              <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                <div style={{ background: "rgba(0,255,136,0.06)", border: "1px solid rgba(0,255,136,0.15)", borderRadius: "10px", padding: "12px 20px", textAlign: "center" }}>
                  <div style={{ color: "#00ff88", fontWeight: 800, fontSize: "1.3rem", fontFamily: "'Syne', sans-serif" }}>$12/hr</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", marginTop: "2px" }}>Upwork Rate</div>
                </div>
                <div style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.15)", borderRadius: "10px", padding: "12px 20px", textAlign: "center" }}>
                  <div style={{ color: "#00d4ff", fontWeight: 800, fontSize: "1.3rem", fontFamily: "'Syne', sans-serif" }}>30+</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", marginTop: "2px" }}>hrs/week</div>
                </div>
                <div style={{ background: "rgba(168,85,247,0.06)", border: "1px solid rgba(168,85,247,0.15)", borderRadius: "10px", padding: "12px 20px", textAlign: "center" }}>
                  <div style={{ color: "#a855f7", fontWeight: 800, fontSize: "1.3rem", fontFamily: "'Syne', sans-serif" }}>2022</div>
                  <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.72rem", marginTop: "2px" }}>GitHub Since</div>
                </div>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: "-20px", background: "radial-gradient(ellipse, rgba(0,255,136,0.1) 0%, transparent 70%)", zIndex: 0 }} />
              <div style={{ ...styles.card, position: "relative", zIndex: 1, borderColor: "rgba(0,255,136,0.15)" }}>
                <div style={{ marginBottom: "1.5rem" }}>
                  <div style={{ color: "#00ff88", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: "0.5rem" }}>📍 Contact Information</div>
                  <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "0.88rem", lineHeight: 2 }}>
                    <div>📧 chinwenduoguejiofor9@gmail.com</div>
                    <div>📞 +234 704 060 8833</div>
                    <div>🏠 20 Akpanim Street, Cross River, Nigeria</div>
                    <div>🌍 Calabar, Nigeria — Available Globally</div>
                  </div>
                </div>
                <div>
                  <div style={{ color: "#00d4ff", fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1rem", marginBottom: "0.8rem" }}>🎓 Key Training</div>
                  {[
                    ["HNG Internship","Frontend, Backend & API Engineering","2026"],
                    ["Data Science Nigeria","Generative AI","2026"],
                    ["3MTT Nigeria","Software Development","2025–2026"],
                    ["Coursera","Software Dev, Python, Frontend","2023–2024"],
                  ].map(([inst, prog, yr]) => (
                    <div key={inst} style={{ marginBottom: "0.7rem", paddingBottom: "0.7rem", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.83rem" }}>{inst}</div>
                      <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.75rem" }}>{prog} · {yr}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "60px 3rem", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div ref={statsRef} style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem", textAlign: "center" }} className="stats-grid">
          {STATS.map((s, i) => (
            <div key={i}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontSize: "2.8rem", fontWeight: 800, color: "#00ff88", lineHeight: 1 }}>
                <AnimatedCounter target={s.value} suffix={s.suffix} active={statsVisible} />
              </div>
              <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8rem", marginTop: "0.5rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "0" }}>
        <div ref={skillsRef} style={{ ...styles.section(skillsVisible), maxWidth: "1200px" }} className="section-pad">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={styles.sectionLabel}>Technical Expertise</div>
            <h2 style={styles.sectionTitle}>Skills & Technologies</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start" }} className="grid-2">
            <div>
              <h3 style={{ color: "#00ff88", fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Core Proficiencies</h3>
              {SKILLS.map(s => <SkillBar key={s.name} {...s} visible={skillsVisible} />)}
            </div>
            <div>
              <h3 style={{ color: "#00ff88", fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem" }}>Tech Stack</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem" }}>
                {SKILL_TAGS.map(tag => (
                  <span key={tag} style={{
                    background: "rgba(0,255,136,0.06)",
                    border: "1px solid rgba(0,255,136,0.2)",
                    borderRadius: "8px",
                    padding: "8px 16px",
                    fontSize: "0.82rem",
                    color: "rgba(255,255,255,0.8)",
                    fontWeight: 500,
                    transition: "all 0.2s",
                    cursor: "default",
                  }}>{tag}</span>
                ))}
              </div>
              <div style={{ marginTop: "2.5rem", ...styles.card, borderColor: "rgba(0,212,255,0.2)", background: "rgba(0,212,255,0.04)" }}>
                <div style={{ color: "#00d4ff", fontFamily: "'Syne', sans-serif", fontWeight: 700, marginBottom: "1rem" }}>🎯 Certifications & Training</div>
                {[
                  "Frontend Web Development — Ashpot (2023)",
                  "Python Programming — Ashpot (2022)",
                  "Graphic Design — Coursera (2022)",
                  "Leadership Training — Abia Leadership Academy (2025)",
                  "Cell Leader — The Campus Church, Ng (2025)",
                  "Computer Appreciation — Kelewhite Ventures (2021)",
                ].map(c => (
                  <div key={c} style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.82rem", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ color: "#00ff88", fontSize: "0.6rem" }}>●</span> {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" style={{ background: "rgba(255,255,255,0.015)", padding: "0" }}>
        <div ref={projectsRef} style={{ ...styles.section(projectsVisible), maxWidth: "1300px" }} className="section-pad">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={styles.sectionLabel}>Portfolio</div>
            <h2 style={styles.sectionTitle}>Featured Projects</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", maxWidth: "500px", margin: "0.8rem auto 0", fontSize: "0.92rem", lineHeight: 1.7 }}>
              A collection of real-world projects spanning health-tech, e-commerce, business tools, and creative design.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1.5rem" }} className="projects-grid">
            {PROJECTS.map((p, i) => (
              <div key={i} className="proj-card" style={{
                ...styles.card,
                borderColor: "rgba(255,255,255,0.06)",
                transition: "all 0.35s ease",
                cursor: "default",
                "--accent": p.color,
                opacity: projectsVisible ? 1 : 0,
                transform: projectsVisible ? "translateY(0)" : "translateY(30px)",
                transitionDelay: `${i * 0.08}s`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                  <div style={{ fontSize: "2rem" }}>{p.icon}</div>
                  <span style={{
                    background: `${p.color}18`,
                    border: `1px solid ${p.color}30`,
                    color: p.color,
                    borderRadius: "6px",
                    padding: "3px 10px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}>{p.category}</span>
                </div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "1.05rem", color: "#fff", marginBottom: "0.4rem" }}>{p.title}</h3>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.75rem", marginBottom: "0.8rem" }}>{p.date}</div>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", lineHeight: 1.7, marginBottom: "1.2rem" }}>{p.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
                  {p.tech.map(t => (
                    <span key={t} style={{ background: "rgba(255,255,255,0.05)", borderRadius: "5px", padding: "3px 10px", fontSize: "0.72rem", color: "rgba(255,255,255,0.5)", fontWeight: 500 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services">
        <div ref={servicesRef} style={{ ...styles.section(servicesVisible), maxWidth: "1200px" }} className="section-pad">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={styles.sectionLabel}>What I Offer</div>
            <h2 style={styles.sectionTitle}>Services</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.2rem" }} className="grid-3" data-cols="4">
            {SERVICES.map((s, i) => (
              <div key={i} className="svc-card" style={{
                ...styles.card,
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "default",
                opacity: servicesVisible ? 1 : 0,
                transform: servicesVisible ? "translateY(0)" : "translateY(25px)",
                transitionDelay: `${i * 0.07}s`,
              }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.8rem" }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: "0.92rem", color: "#fff", marginBottom: "0.6rem" }}>{s.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST BANNER */}
      <section style={{ background: "linear-gradient(135deg, rgba(0,255,136,0.06) 0%, rgba(0,212,255,0.04) 100%)", borderTop: "1px solid rgba(0,255,136,0.1)", borderBottom: "1px solid rgba(0,255,136,0.1)", padding: "60px 3rem" }}>
        <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "clamp(1.4rem,3vw,2.2rem)", color: "#fff", marginBottom: "1rem" }}>
            Trusted by clients. Rated on Upwork.
          </div>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2rem", maxWidth: "600px", margin: "0 auto 2rem" }}>
            I've built projects for businesses, churches, startups, and creatives — delivering quality, reliability, and results that speak for themselves.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", justifyContent: "center", flexWrap: "wrap" }}>
            {[
              ["⭐", "Upwork Verified", "Software Developer"],
              ["🌍", "Global Clients", "Remote-First"],
              ["💬", "English Fluent", "Clear Communication"],
              ["⚡", "Fast Delivery", "30+ hrs/week"],
            ].map(([icon, title, sub]) => (
              <div key={title} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px 24px", minWidth: "140px" }}>
                <div style={{ fontSize: "1.4rem", marginBottom: "4px" }}>{icon}</div>
                <div style={{ color: "#fff", fontWeight: 700, fontSize: "0.85rem" }}>{title}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.72rem" }}>{sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div ref={contactRef} style={{ ...styles.section(contactVisible), maxWidth: "900px" }} className="section-pad">
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div style={styles.sectionLabel}>Get In Touch</div>
            <h2 style={styles.sectionTitle}>Let's Build Something<br />Great Together</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.92rem", lineHeight: 1.7 }}>
              Ready to start your project? I'm available for freelance work worldwide.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "3rem" }} className="grid-2">
            <div>
              {[
                ["📍", "Address", "20 Akpanim Street, Cross River, Nigeria"],
                ["📞", "Call Us", "+234 704 060 8833"],
                ["📧", "Email Us", "chinwenduoguejiofor9@gmail.com"],
              ].map(([icon, label, val]) => (
                <div key={label} style={{ ...styles.card, marginBottom: "1rem", display: "flex", gap: "1rem", alignItems: "flex-start", borderColor: "rgba(0,255,136,0.1)" }}>
                  <span style={{ fontSize: "1.3rem" }}>{icon}</span>
                  <div>
                    <div style={{ color: "#00ff88", fontWeight: 700, fontSize: "0.8rem", marginBottom: "2px" }}>{label}</div>
                    <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.83rem" }}>{val}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: "1.5rem" }}>
                <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "0.8rem", marginBottom: "0.8rem" }}>Find me on</div>
                <div style={{ display: "flex", gap: "0.8rem" }}>
                  {[
                    ["🔗","Upwork","https://www.upwork.com/freelancers/~01a1b2c3"],
                    ["💻","GitHub","https://github.com/OGUEJIOFOR-CHINWENDU-VIVIAN"],
                  ].map(([icon, label]) => (
                    <button key={label} style={{ ...styles.btnOutline, padding: "8px 16px", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "6px" }}>
                      {icon} {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div style={styles.card}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                <input className="input-field" style={styles.input} placeholder="Your Name" value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} />
                <input className="input-field" style={styles.input} placeholder="Your Email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} />
              </div>
              <input className="input-field" style={{ ...styles.input, marginBottom: "1rem" }} placeholder="Subject" value={contactForm.subject} onChange={e => setContactForm({ ...contactForm, subject: e.target.value })} />
              <textarea className="input-field" style={{ ...styles.input, height: "130px", resize: "vertical", marginBottom: "1rem" }} placeholder="Your message..." value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} />
              {sent && <div style={{ color: "#00ff88", fontSize: "0.85rem", marginBottom: "0.8rem", textAlign: "center" }}>✅ Your message has been sent. Thank you!</div>}
              <button className="btn-primary" style={{ ...styles.btnPrimary, width: "100%" }} onClick={handleSend}>
                Send Message →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.05)", padding: "2.5rem 3rem", textAlign: "center" }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: "1.3rem", color: "#00ff88", marginBottom: "0.5rem" }}>VIVIAN<span style={{ color: "#00d4ff" }}>.</span></div>
        <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "0.82rem", marginBottom: "1rem" }}>Full-Stack Developer · Graphic Designer · Health-Tech Enthusiast</div>
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap", marginBottom: "1rem" }}>
          {NAV_LINKS.map(l => (
            <span key={l} style={{ color: "rgba(255,255,255,0.4)", fontSize: "0.78rem", cursor: "pointer", transition: "color 0.2s" }} onClick={() => scrollTo(l)} className="nav-link-item">{l}</span>
          ))}
        </div>
        <div style={{ color: "rgba(255,255,255,0.2)", fontSize: "0.75rem" }}>© {new Date().getFullYear()} Oguejiofor Chinwendu Vivian. All Rights Reserved.</div>
      </footer>
    </div>
  );
}
