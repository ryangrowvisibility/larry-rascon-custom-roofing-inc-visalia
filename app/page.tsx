import Image from "next/image";
import NavBar from "./components/NavBar";

const photos = [
  "https://s3-media0.fl.yelpcdn.com/bphoto/KypF9ervIZixkIcCA47XXQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/khncgKB9aMw757VOb-U6ZQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/ZRfrl8qb2pn7Oj6-Irh7sQ/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/Nj8Plr253Y0VO1ORHdIGcA/l.jpg",
  "https://s3-media0.fl.yelpcdn.com/bphoto/V-GMOK-1gEnLJ0WEnDpFQA/l.jpg",
];

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="9 22 9 12 15 12 15 22" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Roof Replacement",
    desc: "Complete tear-off and installation of new roofing systems. We remove old materials and install with precision built to last decades.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Roof Repair & Patching",
    desc: "Targeted repairs for leaks, storm damage, and worn areas. We take the small jobs other contractors turn away.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <rect x="2" y="3" width="20" height="14" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 10h20" strokeLinecap="round" />
        <path d="M7 17v4M17 17v4" strokeLinecap="round" />
      </svg>
    ),
    title: "Tile Roofing",
    desc: "Lightweight tile installation built for California's climate — beautiful, durable, and Class-A fire resistant.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M12 2L2 7l10 5 10-5-10-5z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Composition Shingles",
    desc: "High-definition, dimensional composition shingles — a versatile and long-lasting choice for any Visalia home.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M17 8C8 10 5.9 16.17 3.82 19.29C3.17 20.25 4.06 21.5 5.14 21.2C10.11 19.82 18.87 16.19 21 11" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 5c0 0-2-1-3 0s-1.5 3-3 4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Wood Shake Roofing",
    desc: "Traditional wood shingle and shake installation with the craftsmanship that comes from 70+ years of experience.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Cap Sheet & Torch Down",
    desc: "Commercial-grade waterproofing systems for flat and low-slope roofs. Proven performance for Tulare County buildings.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <rect x="3" y="3" width="18" height="18" rx="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M3 9h18M9 21V9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Property Management",
    desc: "Multi-unit residential and commercial property roofing — reliable scheduling and quality control for landlords and managers.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="28" height="28">
        <circle cx="12" cy="12" r="10" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points="12 6 12 12 16 14" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "24-Hour Emergency",
    desc: "Roofing emergencies don't wait for business hours. We're available around the clock when your roof can't wait.",
  },
];

const testimonials = [
  {
    story:
      "After getting multiple overpriced quotes, I was referred to Rascon. Casi's service was exceptional from start to finish — the quality of the work was hands-down perfection.",
    context: "Full Roof Replacement",
  },
  {
    story:
      "I needed my patio roof repaired. Most contractors turned down the job because it was too small. Larry Rascon not only took the job but delivered excellent results without hesitation.",
    context: "Patio Roof Repair",
  },
  {
    story:
      "As a first-time caller who didn't know anything about roofing, Vera at Rascon took the time to patiently answer every single question. Every other company treated me like a nuisance.",
    context: "New Customer Experience",
  },
];

export default function Page() {
  return (
    <>
      <NavBar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        id="hero"
        style={{
          position: "relative",
          minHeight: "100dvh",
          display: "flex",
          alignItems: "center",
          background: "oklch(0.12 0.035 35)",
          overflow: "hidden",
        }}
      >
        {/* Background photo with overlay */}
        <div style={{ position: "absolute", inset: 0 }}>
          <Image
            src={photos[0]}
            alt="Roofing work by Larry Rascon Custom Roofing"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "center" }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(135deg, oklch(0.10 0.038 30 / 0.94) 0%, oklch(0.15 0.040 35 / 0.82) 60%, oklch(0.12 0.035 35 / 0.72) 100%)",
            }}
          />
        </div>

        {/* Decorative "70" watermark */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: "-2%",
            top: "50%",
            transform: "translateY(-50%)",
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: "clamp(200px, 26vw, 400px)",
            fontWeight: 700,
            lineHeight: 1,
            color: "oklch(0.96 0.008 72 / 0.045)",
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          70
        </div>

        {/* Hero content */}
        <div
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "clamp(96px, 14vw, 120px) 24px 64px",
            width: "100%",
          }}
        >
          <div style={{ maxWidth: "680px" }}>
            {/* License badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "oklch(0.62 0.14 46 / 0.14)",
                border: "1px solid oklch(0.62 0.14 46 / 0.45)",
                borderRadius: "4px",
                padding: "6px 14px",
                marginBottom: "28px",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="oklch(0.72 0.13 48)" stroke="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              <span
                style={{
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "oklch(0.72 0.13 48)",
                }}
              >
                CSLB License #921770 · Visalia, CA
              </span>
            </div>

            <h1
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "clamp(2.4rem, 5.5vw, 4.2rem)",
                fontWeight: 600,
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                color: "oklch(0.97 0.005 72)",
                margin: "0 0 20px",
              }}
            >
              Visalia&apos;s Family{" "}
              <em style={{ fontStyle: "italic", color: "oklch(0.72 0.13 48)" }}>
                Roofing
              </em>{" "}
              Legacy.
            </h1>

            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "1.1rem",
                fontWeight: 400,
                lineHeight: 1.7,
                color: "oklch(0.84 0.010 72)",
                margin: "0 0 36px",
                maxWidth: "540px",
              }}
            >
              Over 70 years of combined experience. Founded by Larry Rascon, now
              led by Casi Rascon — three generations who treat every roof like it
              covers family. Serving Visalia and all of Tulare County.
            </p>

            {/* CTA buttons */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px",
                marginBottom: "48px",
              }}
            >
              <a
                href="tel:5597306919"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "oklch(0.62 0.14 46)",
                  color: "oklch(0.97 0.005 72)",
                  padding: "14px 28px",
                  borderRadius: "4px",
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  transition: "background 200ms ease",
                  cursor: "pointer",
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.28-1.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                (559) 730-6919
              </a>
              <a
                href="#contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  background: "transparent",
                  color: "oklch(0.96 0.008 72)",
                  padding: "14px 28px",
                  borderRadius: "4px",
                  border: "1px solid oklch(0.60 0.010 72 / 0.4)",
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "1rem",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "border-color 200ms ease",
                  cursor: "pointer",
                }}
              >
                Free Estimate
              </a>
            </div>

            {/* Trust stats */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "28px",
                paddingTop: "24px",
                borderTop: "1px solid oklch(0.50 0.015 72 / 0.2)",
              }}
            >
              {[
                { v: "5.0★", l: "8 Reviews" },
                { v: "70+", l: "Years Combined Exp." },
                { v: "24/7", l: "Emergency Service" },
                { v: "Free", l: "Estimates" },
              ].map((s) => (
                <div key={s.l}>
                  <div
                    style={{
                      fontFamily: '"Spectral", Georgia, serif',
                      fontSize: "1.4rem",
                      fontWeight: 600,
                      color: "oklch(0.74 0.14 82)",
                      lineHeight: 1.1,
                    }}
                  >
                    {s.v}
                  </div>
                  <div
                    style={{
                      fontFamily: '"Barlow", sans-serif',
                      fontSize: "0.72rem",
                      fontWeight: 400,
                      letterSpacing: "0.06em",
                      color: "oklch(0.65 0.010 72)",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CREDENTIAL STRIP ──────────────────────────── */}
      <section
        style={{
          background: "oklch(0.16 0.040 35)",
          padding: "20px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "20px 40px",
            alignItems: "center",
          }}
        >
          {[
            "CSLB License #921770",
            "Family-Owned & Operated",
            "Financing Available",
            "Accepts Credit Cards & Crypto",
            "Free Estimates",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.78rem",
                fontWeight: 500,
                letterSpacing: "0.06em",
                color: "oklch(0.78 0.010 72)",
                textTransform: "uppercase",
              }}
            >
              <div
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  background: "oklch(0.62 0.14 46)",
                  flexShrink: 0,
                }}
              />
              {item}
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────── */}
      <section
        id="services"
        style={{
          background: "oklch(0.98 0.008 72)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "56px" }}>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.62 0.14 46)",
                margin: "0 0 12px",
              }}
            >
              What We Do
            </p>
            <h2
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.015em",
                color: "oklch(0.18 0.035 38)",
                margin: 0,
              }}
            >
              Every Roofing System.{" "}
              <em style={{ fontStyle: "italic", color: "oklch(0.40 0.030 42)" }}>
                Done Right.
              </em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "2px",
              background: "oklch(0.88 0.015 68)",
            }}
          >
            {services.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "oklch(0.98 0.008 72)",
                  padding: "32px",
                }}
              >
                <div
                  style={{
                    color: "oklch(0.62 0.14 46)",
                    marginBottom: "16px",
                  }}
                >
                  {s.icon}
                </div>
                <h3
                  style={{
                    fontFamily: '"Spectral", Georgia, serif',
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "oklch(0.18 0.035 38)",
                    margin: "0 0 8px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.9rem",
                    lineHeight: 1.65,
                    color: "oklch(0.42 0.028 42)",
                    margin: 0,
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────── */}
      <section
        id="about"
        style={{
          background: "oklch(0.16 0.040 35)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "64px",
            alignItems: "center",
          }}
        >
          {/* Photo collage */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "6px",
            }}
          >
            <div
              style={{
                position: "relative",
                aspectRatio: "16/9",
                overflow: "hidden",
                gridColumn: "1 / -1",
              }}
            >
              <Image
                src={photos[1]}
                alt="Roofing craftsmanship by Rascon family"
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            {photos.slice(2, 4).map((src, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  overflow: "hidden",
                }}
              >
                <Image
                  src={src}
                  alt={`Rascon roofing work ${i + 3}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>

          {/* Text */}
          <div>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.62 0.14 46)",
                margin: "0 0 16px",
              }}
            >
              The Rascon Family
            </p>
            <h2
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 600,
                lineHeight: 1.18,
                letterSpacing: "-0.015em",
                color: "oklch(0.95 0.008 72)",
                margin: "0 0 24px",
              }}
            >
              Three Generations.
              <br />
              <em style={{ fontStyle: "italic", color: "oklch(0.72 0.13 48)" }}>
                One Standard.
              </em>
            </h2>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "oklch(0.78 0.010 72)",
                margin: "0 0 18px",
              }}
            >
              Larry Rascon built this company on the belief that every homeowner
              deserves a roofer who shows up, does the work right, and stands
              behind it. That legacy is carried by his son Larry Jr. and
              granddaughter Casi Rascon, who runs day-to-day operations with the
              same hands-on care.
            </p>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "1rem",
                lineHeight: 1.75,
                color: "oklch(0.78 0.010 72)",
                margin: "0 0 32px",
              }}
            >
              When you call, Vera — a trusted member of the team — takes the
              time to answer your questions without rushing or condescension. No
              pressure. Just honest help before you spend a dime.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {[
                { label: "Founded by", value: "Larry Rascon" },
                { label: "Active Operations", value: "Casi Rascon" },
                { label: "Service Area", value: "Visalia & Tulare Co." },
                { label: "License", value: "CSLB #921770" },
              ].map((item) => (
                <div
                  key={item.label}
                  style={{
                    background: "oklch(0.22 0.038 38)",
                    padding: "16px 18px",
                    borderRadius: "4px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: '"Barlow", sans-serif',
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "oklch(0.62 0.14 46)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: '"Spectral", Georgia, serif',
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "oklch(0.92 0.008 72)",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PHOTO GALLERY ─────────────────────────────── */}
      <section
        id="photos"
        style={{
          background: "oklch(0.98 0.008 72)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "48px" }}>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.62 0.14 46)",
                margin: "0 0 12px",
              }}
            >
              Our Work
            </p>
            <h2
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.015em",
                color: "oklch(0.18 0.035 38)",
                margin: 0,
              }}
            >
              Built to Last.{" "}
              <em style={{ fontStyle: "italic", color: "oklch(0.40 0.030 42)" }}>
                Built to Show.
              </em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "8px",
            }}
          >
            {photos.map((src, i) => (
              <div
                key={i}
                style={{
                  position: "relative",
                  aspectRatio: "4/3",
                  overflow: "hidden",
                  gridColumn: i === 0 ? "1 / 3" : "auto",
                  gridRow: i === 0 ? "1 / 2" : "auto",
                }}
              >
                <Image
                  src={src}
                  alt={`Larry Rascon roofing work example ${i + 1}`}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────── */}
      <section
        id="testimonials"
        style={{
          background: "oklch(0.96 0.012 70)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ marginBottom: "52px" }}>
            <p
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "oklch(0.62 0.14 46)",
                margin: "0 0 12px",
              }}
            >
              What Customers Say
            </p>
            <h2
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "clamp(1.9rem, 3.5vw, 2.8rem)",
                fontWeight: 600,
                letterSpacing: "-0.015em",
                color: "oklch(0.18 0.035 38)",
                margin: 0,
              }}
            >
              5 Stars.{" "}
              <em style={{ fontStyle: "italic" }}>Every Time.</em>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "24px",
            }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{
                  background: "oklch(0.98 0.008 72)",
                  padding: "36px",
                  borderRadius: "4px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "3px",
                    marginBottom: "20px",
                  }}
                >
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="oklch(0.74 0.14 82)" stroke="none">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: '"Spectral", Georgia, serif',
                    fontSize: "1.02rem",
                    fontStyle: "italic",
                    lineHeight: 1.72,
                    color: "oklch(0.22 0.035 40)",
                    margin: "0 0 20px",
                  }}
                >
                  &ldquo;{t.story}&rdquo;
                </p>
                <div
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: "oklch(0.62 0.14 46)",
                  }}
                >
                  — Verified Review · {t.context}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "40px", textAlign: "center" }}>
            <a
              href="https://www.yelp.com/biz/larry-rascon-custom-roofing-visalia-2"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.875rem",
                fontWeight: 600,
                color: "oklch(0.54 0.13 44)",
                textDecoration: "none",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              View All Reviews on Yelp
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* ── CONTACT ───────────────────────────────────── */}
      <section
        id="contact"
        style={{
          background: "oklch(0.98 0.008 72)",
          padding: "clamp(64px, 10vw, 96px) 24px",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "64px",
            }}
          >
            {/* Contact info */}
            <div>
              <p
                style={{
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "oklch(0.62 0.14 46)",
                  margin: "0 0 16px",
                }}
              >
                Get In Touch
              </p>
              <h2
                style={{
                  fontFamily: '"Spectral", Georgia, serif',
                  fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                  fontWeight: 600,
                  letterSpacing: "-0.015em",
                  color: "oklch(0.18 0.035 38)",
                  margin: "0 0 32px",
                  lineHeight: 1.18,
                }}
              >
                Free Estimate.{" "}
                <em style={{ fontStyle: "italic" }}>No Pressure.</em>
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <a
                  href="tel:5597306919"
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    textDecoration: "none",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.62 0.14 46 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.62 0.14 46)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.69h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.16 6.16l1.28-1.28a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Barlow", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.52 0.028 42)", marginBottom: "2px" }}>Call Us</div>
                    <div style={{ fontFamily: '"Spectral", Georgia, serif', fontSize: "1.25rem", fontWeight: 600, color: "oklch(0.18 0.035 38)" }}>(559) 730-6919</div>
                  </div>
                </a>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.62 0.14 46 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.62 0.14 46)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Barlow", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.52 0.028 42)", marginBottom: "2px" }}>Location</div>
                    <div style={{ fontFamily: '"Barlow", sans-serif', fontSize: "0.95rem", color: "oklch(0.30 0.032 42)", lineHeight: 1.5 }}>
                      29725 Rd 158<br />Visalia, CA 93292
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "oklch(0.62 0.14 46 / 0.1)",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      color: "oklch(0.62 0.14 46)",
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontFamily: '"Barlow", sans-serif', fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "oklch(0.52 0.028 42)", marginBottom: "2px" }}>Availability</div>
                    <div style={{ fontFamily: '"Barlow", sans-serif', fontSize: "0.95rem", color: "oklch(0.30 0.032 42)" }}>
                      24-Hour Emergency Service Available
                    </div>
                  </div>
                </div>
              </div>

              {/* Emergency callout */}
              <div
                style={{
                  marginTop: "36px",
                  background: "oklch(0.16 0.040 35)",
                  padding: "24px",
                  borderRadius: "4px",
                }}
              >
                <div
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    color: "oklch(0.62 0.14 46)",
                    marginBottom: "8px",
                  }}
                >
                  Roofing Emergency?
                </div>
                <p
                  style={{
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.9rem",
                    color: "oklch(0.78 0.010 72)",
                    margin: "0 0 16px",
                    lineHeight: 1.6,
                  }}
                >
                  We offer 24-hour emergency service. When your roof can&apos;t wait, we answer.
                </p>
                <a
                  href="tel:5597306919"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "oklch(0.62 0.14 46)",
                    color: "oklch(0.97 0.005 72)",
                    padding: "11px 22px",
                    borderRadius: "4px",
                    fontFamily: '"Barlow", sans-serif',
                    fontSize: "0.9rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    cursor: "pointer",
                  }}
                >
                  Call Now — (559) 730-6919
                </a>
              </div>
            </div>

            {/* Map */}
            <div>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "4/3",
                  overflow: "hidden",
                  borderRadius: "4px",
                  background: "oklch(0.92 0.015 68)",
                }}
              >
                <iframe
                  title="Larry Rascon Custom Roofing Location"
                  src="https://maps.google.com/maps?q=29725+Rd+158,+Visalia,+CA+93292&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
              <p
                style={{
                  fontFamily: '"Barlow", sans-serif',
                  fontSize: "0.8rem",
                  color: "oklch(0.52 0.026 44)",
                  margin: "12px 0 0",
                  textAlign: "center",
                }}
              >
                Proudly serving Visalia and all of Tulare County
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────── */}
      <footer
        style={{
          background: "oklch(0.12 0.035 35)",
          padding: "48px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div>
            <div
              style={{
                fontFamily: '"Spectral", Georgia, serif',
                fontSize: "1.05rem",
                fontWeight: 600,
                color: "oklch(0.94 0.008 72)",
                marginBottom: "4px",
              }}
            >
              Larry Rascon Custom Roofing Inc
            </div>
            <div
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.8rem",
                color: "oklch(0.55 0.012 72)",
              }}
            >
              CSLB #921770 · Visalia, CA 93292
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px",
              alignItems: "center",
            }}
          >
            <a
              href="tel:5597306919"
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.875rem",
                color: "oklch(0.75 0.010 72)",
                textDecoration: "none",
              }}
            >
              (559) 730-6919
            </a>
            <a
              href="https://www.yelp.com/biz/larry-rascon-custom-roofing-visalia-2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Larry Rascon Custom Roofing on Yelp"
              style={{ color: "oklch(0.60 0.010 72)" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21.111 18.226c-.141.969-2.119 3.483-3.029 3.847-.311.124-.623.094-.867-.09l-1.575-1.09c-.882-.609-2.478-1.822-2.478-1.822s-.064-.034-.064-.168c0-.057.033-.209.213-.328l1.14-.785c.32-.22.622-.094.622-.094l3.528 2.43c.12.082.188.09.234.068.25-.123 1.73-2.154 1.876-2.773.022-.09.006-.178-.06-.225l-3.529-2.431s-.094-.065-.094-.215c0-.06.018-.139.066-.213l.777-1.133c.139-.201.315-.234.315-.234.889.108 3.419 1.479 4.07 2.293.373.459.452.814.374 1.338M9.463 6.37c-.182-.935-2.9-3.065-3.864-3.256-.32-.063-.617.036-.822.254L3.65 4.736C2.833 5.56 1.48 6.988 1.48 6.988s-.04.059-.04.197c0 .056.024.213.189.344l1.279.992c.358.276.648.094.648.094L7.78 4.52c.129-.101.197-.098.241-.072.236.147 1.406 2.385 1.449 3.023.006.09-.02.175-.091.211L5.153 10.67s-.107.046-.138.197c-.011.057-.006.136.027.218l.589 1.244c.104.22.277.273.277.273.853.056 3.637-1.076 4.394-1.822.435-.426.529-.782.513-1.313l-.352-2.897m11.463 6.028c-.018-.059-.037-.139-.037-.139l-.449-1.887s.009-.154-.098-.254c-.041-.039-.103-.064-.193-.068l-4.228-.164s-.162-.013-.229-.146c-.03-.058-.044-.152.019-.252l.594-1.256c.119-.252.355-.256.355-.256.857-.062 3.662 1.007 4.438 1.737.445.413.547.77.545 1.301l-.049.896-.668.488m-7.86-9.75C12.657 2 11.146 1.997 10.56 2.14c-.302.074-.516.258-.613.514l-.631 1.786c-.354.99-1.002 2.779-1.002 2.779s-.028.073-.028.209c0 .057.023.201.185.316l1.228.872c.346.244.645.113.645.113l3.069-4.236c.105-.146.157-.17.197-.162.234.053 1.719 2.054 1.899 2.661.028.088.019.177-.042.233l-3.07 4.233s-.078.09-.064.234c.007.059.04.138.105.209l.994 1.076c.176.188.361.193.361.193.8-.234 3.029-1.998 3.487-2.979.259-.553.232-.914.025-1.407l-1.168-2.598" />
              </svg>
            </a>
          </div>
        </div>
        <div
          style={{
            maxWidth: "1200px",
            margin: "20px auto 0",
            paddingTop: "20px",
            borderTop: "1px solid oklch(0.28 0.035 40 / 0.4)",
            fontFamily: '"Barlow", sans-serif',
            fontSize: "0.75rem",
            color: "oklch(0.42 0.010 72)",
          }}
        >
          © {new Date().getFullYear()} Larry Rascon Custom Roofing Inc. All rights reserved. · Serving Visalia and Tulare County, CA
        </div>
      </footer>
    </>
  );
}
