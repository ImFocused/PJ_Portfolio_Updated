import React, { useState, useEffect } from 'react';
import { Linkedin, Download, ArrowUpRight, GraduationCap } from 'lucide-react';

export default function Hero() {
  const titles = ["Software Developer", "CS Engineer", "Tech Innovator", "Content Creator"];
  const [titleIndex, setTitleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === titles[titleIndex].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 1500);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);

    return () => clearTimeout(timeout);
  }, [subIndex, titleIndex, reverse]);

  return (
    <section
      id="home"
      style={{
        minHeight: '90vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: '6rem',
      }}
    >
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Left Text */}
          <div>
            <div className="glass-pill" style={{ marginBottom: '1.25rem' }}>
              <GraduationCap size={15} color="var(--accent-cyan)" />
              <span>FE Computer Science & Eng. • WIT,Solapur</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(2.5rem, 4.5vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: 1.15,
                marginBottom: '0.75rem',
              }}
            >
              Hi, I'm{' '}
              <span className="gradient-text">Pratham Jain</span>
            </h1>

            <div
              style={{
                fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                minHeight: '2.2rem',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontFamily: 'var(--font-heading)',
                marginBottom: '1.25rem',
              }}
            >
              <span>{titles[titleIndex].substring(0, subIndex)}</span>
              <span
                style={{
                  width: '2px',
                  height: '1.2em',
                  background: 'var(--accent-cyan)',
                  display: 'inline-block',
                }}
              />
            </div>

            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: '1.05rem',
                lineHeight: 1.7,
                marginBottom: '2rem',
                maxWidth: '520px',
              }}
            >
              Building innovative software platforms, web experiences, and sustainable technology solutions.
              Focused on clean code and practical problem solving.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <a
                href="https://www.linkedin.com/in/prthm-jain"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Linkedin size={18} />
                <span>Connect on LinkedIn</span>
              </a>

              <a
                href="PJ_RESUME.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Download size={18} />
                <span>Download Resume</span>
              </a>
            </div>
          </div>

          {/* Right Clean Avatar Card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              className="glass-card"
              style={{
                padding: '10px',
                borderRadius: '20px',
                maxWidth: '330px',
                width: '100%',
                border: '1px solid var(--border-glass)',
              }}
            >
              <div
                style={{
                  borderRadius: '14px',
                  overflow: 'hidden',
                  height: '360px',
                  position: 'relative',
                }}
              >
                <img
                  src="land_img.jpg"
                  alt="Pratham Jain"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center top',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = 'landing_page.jpg';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
