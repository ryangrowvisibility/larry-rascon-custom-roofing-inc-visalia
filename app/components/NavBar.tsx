"use client";
import { useState } from "react";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#about", label: "About" },
    { href: "#photos", label: "Our Work" },
    { href: "#testimonials", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: "oklch(0.12 0.035 35 / 0.95)",
        backdropFilter: "blur(8px)",
        borderBottom: "1px solid oklch(0.30 0.035 40 / 0.4)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            fontFamily: '"Spectral", Georgia, serif',
            fontSize: "1.1rem",
            fontWeight: 600,
            color: "oklch(0.96 0.008 72)",
            textDecoration: "none",
            letterSpacing: "-0.01em",
            lineHeight: 1.2,
          }}
        >
          Larry Rascon
          <span
            style={{
              display: "block",
              fontFamily: '"Barlow", sans-serif',
              fontSize: "0.65rem",
              fontWeight: 400,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "oklch(0.70 0.13 48)",
            }}
          >
            Custom Roofing
          </span>
        </a>

        {/* Desktop links */}
        <div
          style={{ display: "flex", gap: "32px", alignItems: "center" }}
          className="hidden md:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              style={{
                fontFamily: '"Barlow", sans-serif',
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "oklch(0.82 0.010 72)",
                textDecoration: "none",
                transition: "color 200ms ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "oklch(0.70 0.13 48)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "oklch(0.82 0.010 72)")
              }
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:5597306919"
            style={{
              background: "oklch(0.62 0.14 46)",
              color: "oklch(0.97 0.005 72)",
              padding: "8px 20px",
              borderRadius: "4px",
              fontFamily: '"Barlow", sans-serif',
              fontSize: "0.875rem",
              fontWeight: 600,
              textDecoration: "none",
              letterSpacing: "0.02em",
              transition: "background 200ms ease, transform 160ms ease-out",
              cursor: "pointer",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "oklch(0.54 0.13 44)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "oklch(0.62 0.14 46)")
            }
            onMouseDown={(e) =>
              (e.currentTarget.style.transform = "scale(0.97)")
            }
            onMouseUp={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            (559) 730-6919
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          aria-label="Toggle menu"
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            color: "oklch(0.96 0.008 72)",
          }}
          className="md:hidden"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            background: "oklch(0.14 0.038 35)",
            borderTop: "1px solid oklch(0.28 0.035 40 / 0.5)",
            padding: "16px 24px 24px",
          }}
          className="md:hidden"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "12px 0",
                fontFamily: '"Barlow", sans-serif',
                fontSize: "1rem",
                fontWeight: 500,
                color: "oklch(0.88 0.010 72)",
                textDecoration: "none",
                borderBottom: "1px solid oklch(0.28 0.035 40 / 0.3)",
              }}
            >
              {l.label}
            </a>
          ))}
          <a
            href="tel:5597306919"
            style={{
              display: "block",
              marginTop: "16px",
              background: "oklch(0.62 0.14 46)",
              color: "oklch(0.97 0.005 72)",
              padding: "12px 20px",
              borderRadius: "4px",
              fontFamily: '"Barlow", sans-serif',
              fontSize: "1rem",
              fontWeight: 600,
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Call (559) 730-6919
          </a>
        </div>
      )}
    </nav>
  );
}
