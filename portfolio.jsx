import { useState, useEffect, useRef } from "react";

// ─── Grain texture overlay via SVG filter ───────────────────────────────────
const GrainFilter = () => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id="grain">
      <feTurbulence
        type="fractalNoise"
        baseFrequency="0.75"
        numOctaves="4"
        stitchTiles="stitch"
      />
      <feColorMatrix type="saturate" values="0" />
      <feBlend in="SourceGraphic" mode="multiply" result="blend" />
      <feComposite in="blend" in2="SourceGraphic" operator="in" />
    </filter>
  </svg>
);

// ─── Cinematic photo data ────────────────────────────────────────────────────
const photos = [
  {
    id: 1,
    height: "h-80",
    iso: "ISO 400",
    lens: "50mm",
    aperture: "f/1.8",
    label: "PARIS, 2023",
    hue: "from-zinc-800 to-stone-900",
    accent: "#C8B49A",
  },
  {
    id: 2,
    height: "h-56",
    iso: "ISO 800",
    lens: "35mm",
    aperture: "f/2.8",
    label: "TOKYO, 2023",
    hue: "from-neutral-800 to-zinc-900",
    accent: "#9BADB7",
  },
  {
    id: 3,
    height: "h-96",
    iso: "ISO 200",
    lens: "85mm",
    aperture: "f/1.4",
    label: "NEW YORK, 2024",
    hue: "from-stone-800 to-neutral-900",
    accent: "#B8C4B0",
  },
  {
    id: 4,
    height: "h-64",
    iso: "ISO 1600",
    lens: "28mm",
    aperture: "f/4.0",
    label: "BERLIN, 2024",
    hue: "from-zinc-900 to-stone-800",
    accent: "#D4A99A",
  },
  {
    id: 5,
    height: "h-72",
    iso: "ISO 400",
    lens: "50mm",
    aperture: "f/2.0",
    label: "LONDON, 2023",
    hue: "from-stone-900 to-zinc-800",
    accent: "#A8B8C8",
  },
  {
    id: 6,
    height: "h-48",
    iso: "ISO 3200",
    lens: "24mm",
    aperture: "f/5.6",
    label: "ROME, 2024",
    hue: "from-neutral-900 to-stone-900",
    accent: "#C4B89A",
  },
  {
    id: 7,
    height: "h-88",
    iso: "ISO 800",
    lens: "135mm",
    aperture: "f/2.0",
    label: "KYOTO, 2023",
    hue: "from-stone-800 to-neutral-800",
    accent: "#B0C4B4",
  },
  {
    id: 8,
    height: "h-60",
    iso: "ISO 400",
    lens: "50mm",
    aperture: "f/1.6",
    label: "PRAGUE, 2024",
    hue: "from-zinc-800 to-neutral-900",
    accent: "#C8B4A4",
  },
  {
    id: 9,
    height: "h-80",
    iso: "ISO 200",
    lens: "70mm",
    aperture: "f/2.8",
    label: "LISBON, 2024",
    hue: "from-neutral-800 to-zinc-900",
    accent: "#D4C4A8",
  },
];

// ─── Noise grain overlay ─────────────────────────────────────────────────────
const GrainOverlay = () => (
  <div
    className="pointer-events-none fixed inset-0 z-50 opacity-[0.035]"
    style={{
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      backgroundRepeat: "repeat",
      backgroundSize: "192px",
    }}
  />
);

// ─── Header ──────────────────────────────────────────────────────────────────
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-700"
      style={{
        backgroundColor: scrolled ? "rgba(18,18,18,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(229,229,229,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex items-center justify-between">
        {/* Brand */}
        <div className="flex flex-col leading-none">
          <span
            className="text-[#E5E5E5] font-light tracking-[0.3em] text-xs uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            E. MARCHETTI
          </span>
          <span
            className="text-[#666] tracking-[0.5em] text-[9px] uppercase mt-0.5"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Photographer
          </span>
        </div>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-10">
          {["Gallery", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#999] hover:text-[#E5E5E5] tracking-[0.25em] text-[10px] uppercase transition-colors duration-300"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              {item}
            </a>
          ))}
          <div className="w-px h-4 bg-[#333]" />
          <span className="text-[#555] tracking-[0.2em] text-[9px] uppercase">
            EST. 2018
          </span>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span
            className={`block w-5 h-px bg-[#E5E5E5] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-[#E5E5E5] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-5 h-px bg-[#E5E5E5] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${menuOpen ? "max-h-48" : "max-h-0"}`}
        style={{ backgroundColor: "rgba(18,18,18,0.97)" }}
      >
        <nav className="flex flex-col px-6 pb-6 gap-5">
          {["Gallery", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#999] hover:text-[#E5E5E5] tracking-[0.3em] text-xs uppercase transition-colors duration-300"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-end">
      {/* BG placeholder – dramatic dark gradient simulating cinematic still */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0a0a0a 0%, #1a1410 35%, #0f0e0c 60%, #080808 100%)",
        }}
      />

      {/* Simulated light leak top-left */}
      <div
        className="absolute top-0 left-0 w-96 h-96 opacity-10"
        style={{
          background:
            "radial-gradient(ellipse at top left, #C8A878 0%, transparent 70%)",
        }}
      />

      {/* Film grain over hero */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "256px",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.85) 100%)",
        }}
      />

      {/* Film strip border top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8A87840] to-transparent" />

      {/* Frame number — analog detail */}
      <div className="absolute top-24 right-8 md:right-16 flex flex-col items-end gap-1">
        <span className="text-[#C8A878] opacity-40 text-[9px] tracking-[0.4em] font-mono">
          FRAME 24
        </span>
        <span className="text-[#666] text-[9px] tracking-[0.3em] font-mono">
          35mm / KODAK
        </span>
      </div>

      {/* Main typography */}
      <div
        className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-28"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(24px)",
          transition: "opacity 1.2s ease, transform 1.2s ease",
          transitionDelay: "0.3s",
        }}
      >
        {/* Eyebrow */}
        <p
          className="text-[#C8A878] tracking-[0.45em] text-[10px] uppercase mb-6 opacity-80"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          Selected Works · 2018–2024
        </p>

        {/* Title */}
        <h1
          className="text-[#E5E5E5] font-light leading-none mb-2"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            letterSpacing: "-0.01em",
          }}
        >
          Light &
        </h1>
        <h1
          className="font-light leading-none mb-10"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(3.5rem, 10vw, 9rem)",
            letterSpacing: "-0.01em",
            WebkitTextStroke: "1px rgba(229,229,229,0.35)",
            color: "transparent",
          }}
        >
          Shadow
        </h1>

        {/* Subtitle row */}
        <div className="flex items-center gap-6 flex-wrap">
          <p
            className="text-[#777] tracking-[0.2em] text-xs uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            Analog · Street · Portrait
          </p>
          <div className="w-12 h-px bg-[#444]" />

          {/* Explore arrow */}
          <a
            href="#gallery"
            className="group flex items-center gap-3 text-[#999] hover:text-[#E5E5E5] transition-colors duration-400"
          >
            <span
              className="tracking-[0.3em] text-[10px] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              Explore
            </span>
            <div className="relative w-8 h-px bg-[#555] group-hover:bg-[#E5E5E5] transition-colors duration-400 overflow-visible">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 border-r border-t border-current rotate-45 group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{
          opacity: loaded ? 0.5 : 0,
          transition: "opacity 1s ease",
          transitionDelay: "1.5s",
        }}
      >
        <div
          className="w-px h-10 bg-gradient-to-b from-[#E5E5E5] to-transparent"
          style={{
            animation: "scrollPulse 2s ease-in-out infinite",
          }}
        />
      </div>

      <style>{`
        @keyframes scrollPulse {
          0%, 100% { opacity: 0.3; transform: scaleY(1); }
          50% { opacity: 0.8; transform: scaleY(1.2); }
        }
      `}</style>
    </section>
  );
};

// ─── Photo Card ──────────────────────────────────────────────────────────────
const PhotoCard = ({ photo, index }) => {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const t = setTimeout(() => setVisible(true), index * 80);
          return () => clearTimeout(t);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden cursor-pointer ${photo.height}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.8s ease, transform 0.8s ease",
        // Analog border via box-shadow + outline
        boxShadow: hovered
          ? `0 0 0 1px rgba(229,229,229,0.12), inset 0 0 0 1px rgba(229,229,229,0.04), 0 24px 48px rgba(0,0,0,0.7)`
          : `0 0 0 1px rgba(229,229,229,0.04), inset 0 0 0 1px rgba(229,229,229,0.02), 0 8px 24px rgba(0,0,0,0.5)`,
        transition:
          "opacity 0.8s ease, transform 0.8s ease, box-shadow 0.5s ease",
      }}
    >
      {/* Gradient background simulating an underdeveloped film photograph */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${photo.hue}`}
        style={{
          transition: "transform 0.7s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      />

      {/* Grain overlay per card */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 128 128' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Ambient color accent */}
      <div
        className="absolute inset-0 opacity-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at 30% 70%, ${photo.accent}18 0%, transparent 60%)`,
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Corner frame marks – analog camera viewfinder detail */}
      {[
        "top-2 left-2",
        "top-2 right-2",
        "bottom-2 left-2",
        "bottom-2 right-2",
      ].map((pos, i) => (
        <div key={i} className={`absolute ${pos} w-3 h-3 opacity-20`}>
          <div
            className="absolute inset-0 border-[#E5E5E5]"
            style={{
              borderTopWidth: i < 2 ? "1px" : 0,
              borderBottomWidth: i >= 2 ? "1px" : 0,
              borderLeftWidth: i % 2 === 0 ? "1px" : 0,
              borderRightWidth: i % 2 === 1 ? "1px" : 0,
            }}
          />
        </div>
      ))}

      {/* Location label (always visible at bottom) */}
      <div className="absolute bottom-3 left-4">
        <span
          className="text-[#E5E5E5] opacity-40 tracking-[0.35em] text-[8px] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          {photo.label}
        </span>
      </div>

      {/* Metadata on hover */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-1.5"
        style={{
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}
      >
        <div
          className="flex items-center gap-2 px-3 py-1.5"
          style={{
            background: "rgba(18,18,18,0.75)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(229,229,229,0.08)",
          }}
        >
          <span
            className="text-[#E5E5E5] tracking-[0.3em] text-[9px] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {photo.iso}
          </span>
          <div className="w-px h-3 bg-[#555]" />
          <span
            className="text-[#E5E5E5] tracking-[0.3em] text-[9px] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {photo.lens}
          </span>
          <div className="w-px h-3 bg-[#555]" />
          <span
            className="text-[#E5E5E5] tracking-[0.3em] text-[9px] uppercase"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {photo.aperture}
          </span>
        </div>
        <span
          className="text-[#C8A878] tracking-[0.4em] text-[8px] uppercase opacity-70"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          View Series
        </span>
      </div>
    </div>
  );
};

// ─── Gallery ─────────────────────────────────────────────────────────────────
const Gallery = () => (
  <section id="gallery" className="py-28 px-6 md:px-12 max-w-7xl mx-auto">
    {/* Section header */}
    <div className="flex items-end justify-between mb-16 flex-wrap gap-6">
      <div>
        <p
          className="text-[#C8A878] tracking-[0.45em] text-[9px] uppercase mb-4 opacity-70"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          01 / Gallery
        </p>
        <h2
          className="text-[#E5E5E5] font-light leading-none"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(2.2rem, 5vw, 4rem)",
            letterSpacing: "-0.01em",
          }}
        >
          Selected
          <br />
          <span
            style={{
              WebkitTextStroke: "1px rgba(229,229,229,0.3)",
              color: "transparent",
            }}
          >
            Frames
          </span>
        </h2>
      </div>
      <p
        className="text-[#555] tracking-[0.15em] text-xs max-w-xs leading-relaxed"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        Captured on 35mm film across cities and solitudes. Every frame a study
        in available light.
      </p>
    </div>

    {/* Masonry grid — 3 columns CSS masonry */}
    <div
      style={{
        columns: "3",
        columnGap: "12px",
        columnFill: "balance",
      }}
      className="[column-count:1] sm:[column-count:2] lg:[column-count:3]"
    >
      {photos.map((photo, index) => (
        <div key={photo.id} className="mb-3 break-inside-avoid">
          <PhotoCard photo={photo} index={index} />
        </div>
      ))}
    </div>

    {/* Load more */}
    <div className="flex justify-center mt-16">
      <button
        className="group flex items-center gap-4 text-[#666] hover:text-[#E5E5E5] transition-colors duration-400 py-3 px-8"
        style={{
          border: "1px solid rgba(229,229,229,0.08)",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.3em",
        }}
      >
        <span className="text-[10px] uppercase tracking-[0.4em]">
          View Archive
        </span>
        <div className="w-6 h-px bg-current group-hover:w-10 transition-all duration-400" />
      </button>
    </div>
  </section>
);

// ─── About ───────────────────────────────────────────────────────────────────
const About = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      className="py-28 px-6 md:px-12 max-w-7xl mx-auto border-t"
      style={{ borderColor: "rgba(229,229,229,0.06)" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
        {/* Left: portrait placeholder */}
        <div
          className="relative aspect-[3/4] max-w-sm"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(-24px)",
            transition: "opacity 1s ease, transform 1s ease",
          }}
        >
          <div
            className="w-full h-full"
            style={{
              background:
                "linear-gradient(160deg, #1e1a16 0%, #0f0e0c 50%, #181410 100%)",
              boxShadow:
                "0 0 0 1px rgba(229,229,229,0.06), 0 32px 64px rgba(0,0,0,0.6)",
            }}
          />
          {/* Analog corner marks */}
          {[
            "top-3 left-3",
            "top-3 right-3",
            "bottom-3 left-3",
            "bottom-3 right-3",
          ].map((pos, i) => (
            <div key={i} className={`absolute ${pos} w-4 h-4 opacity-30`}>
              <div
                className="absolute inset-0 border-[#C8A878]"
                style={{
                  borderTopWidth: i < 2 ? "1px" : 0,
                  borderBottomWidth: i >= 2 ? "1px" : 0,
                  borderLeftWidth: i % 2 === 0 ? "1px" : 0,
                  borderRightWidth: i % 2 === 1 ? "1px" : 0,
                }}
              />
            </div>
          ))}
          <div className="absolute bottom-4 left-4 right-4">
            <div
              className="h-px bg-gradient-to-r from-[#C8A87840] to-transparent mb-2"
            />
            <span
              className="text-[#C8A878] opacity-50 tracking-[0.35em] text-[8px] uppercase"
              style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
            >
              KODAK PORTRA 400
            </span>
          </div>
        </div>

        {/* Right: bio */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateX(0)" : "translateX(24px)",
            transition: "opacity 1s ease 0.2s, transform 1s ease 0.2s",
          }}
        >
          <p
            className="text-[#C8A878] tracking-[0.45em] text-[9px] uppercase mb-6 opacity-70"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            02 / About
          </p>
          <h2
            className="text-[#E5E5E5] font-light leading-tight mb-8"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
            }}
          >
            Chasing light
            <br />
            <em>with intent.</em>
          </h2>
          <div
            className="space-y-5 text-[#777] leading-relaxed"
            style={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontSize: "1.05rem",
              letterSpacing: "0.02em",
            }}
          >
            <p>
              Based between Paris and Tokyo. Six years shooting analog on city
              streets, quiet interiors, and the moments between moments.
            </p>
            <p>
              Everything begins with a roll of Kodak Portra or Ilford HP5. The
              grain isn't a flaw — it's the fingerprint of light meeting silver
              halide at 1/250th of a second.
            </p>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-10 pt-8" style={{ borderTop: "1px solid rgba(229,229,229,0.08)" }}>
            {[
              ["12k+", "Frames Shot"],
              ["47", "Series"],
              ["8", "Countries"],
            ].map(([num, label]) => (
              <div key={label}>
                <div
                  className="text-[#E5E5E5] font-light"
                  style={{
                    fontFamily: "'Cormorant Garamond', Georgia, serif",
                    fontSize: "1.8rem",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {num}
                </div>
                <div
                  className="text-[#555] tracking-[0.25em] text-[9px] uppercase mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Contact Footer ───────────────────────────────────────────────────────────
const ContactFooter = () => (
  <footer
    id="contact"
    className="relative py-28 px-6 text-center overflow-hidden"
    style={{
      borderTop: "1px solid rgba(229,229,229,0.06)",
      background:
        "linear-gradient(to bottom, #121212 0%, #0a0908 100%)",
    }}
  >
    {/* Ambient glow */}
    <div
      className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 opacity-5"
      style={{
        background:
          "radial-gradient(ellipse at top, #C8A878 0%, transparent 70%)",
      }}
    />

    <div className="relative max-w-lg mx-auto">
      <p
        className="text-[#C8A878] tracking-[0.45em] text-[9px] uppercase mb-8 opacity-70"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        03 / Contact
      </p>
      <h2
        className="text-[#E5E5E5] font-light mb-4"
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          letterSpacing: "-0.01em",
        }}
      >
        Let's make
        <br />
        <span
          style={{
            WebkitTextStroke: "1px rgba(229,229,229,0.35)",
            color: "transparent",
          }}
        >
          something real.
        </span>
      </h2>
      <p
        className="text-[#555] tracking-[0.15em] text-sm mb-10 leading-relaxed"
        style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
      >
        Open for editorial commissions,
        <br />
        gallery inquiries & print orders.
      </p>

      {/* Email */}
      <a
        href="mailto:hello@emarchetti.com"
        className="inline-flex items-center gap-3 text-[#999] hover:text-[#E5E5E5] transition-colors duration-400 group mb-14"
      >
        <div className="w-8 h-px bg-current group-hover:w-12 transition-all duration-400" />
        <span
          className="tracking-[0.25em] text-xs uppercase"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          hello@emarchetti.com
        </span>
        <div className="w-8 h-px bg-current group-hover:w-12 transition-all duration-400" />
      </a>

      {/* Social links */}
      <div className="flex items-center justify-center gap-8 mb-16">
        {["Instagram", "VSCO", "Behance", "Darkroom"].map((link, i) => (
          <a
            key={link}
            href="#"
            className="text-[#555] hover:text-[#E5E5E5] tracking-[0.25em] text-[9px] uppercase transition-colors duration-300"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            {link}
          </a>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-6 justify-center mb-8">
        <div className="w-16 h-px bg-[#2a2a2a]" />
        <div className="w-1 h-1 bg-[#444] rounded-full" />
        <div className="w-16 h-px bg-[#2a2a2a]" />
      </div>

      {/* Wordmark footer */}
      <div className="flex flex-col items-center gap-1">
        <span
          className="text-[#333] tracking-[0.5em] text-[10px] uppercase"
          style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
        >
          E. MARCHETTI PHOTOGRAPHY
        </span>
        <span className="text-[#2a2a2a] text-[9px] tracking-[0.3em] font-mono">
          © 2024 · ALL RIGHTS RESERVED
        </span>
      </div>
    </div>
  </footer>
);

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
        rel="stylesheet"
      />

      <GrainFilter />
      <GrainOverlay />

      <div
        className="min-h-screen"
        style={{
          backgroundColor: "#121212",
          color: "#E5E5E5",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
        }}
      >
        <Header />
        <main>
          <Hero />
          <Gallery />
          <About />
        </main>
        <ContactFooter />
      </div>

      <style>{`
        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }
        html {
          scroll-behavior: smooth;
        }
        ::-webkit-scrollbar {
          width: 4px;
        }
        ::-webkit-scrollbar-track {
          background: #121212;
        }
        ::-webkit-scrollbar-thumb {
          background: #2a2a2a;
          border-radius: 2px;
        }
        ::selection {
          background: rgba(200, 168, 120, 0.25);
          color: #E5E5E5;
        }
      `}</style>
    </>
  );
}
