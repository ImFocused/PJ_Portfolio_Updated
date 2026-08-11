import React from 'react';
import { ChevronUp, Heart, Github, Linkedin, Youtube } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-glass)',
        background: 'rgba(6, 9, 19, 0.95)',
        backdropFilter: 'blur(16px)',
        padding: '2.5rem 0',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1.5rem',
        }}
      >
        {/* Back to top button */}
        <button
          onClick={scrollToTop}
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-glass)',
            color: 'var(--accent-cyan)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 15px rgba(0, 240, 255, 0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'var(--accent-cyan)';
            e.currentTarget.style.color = '#000';
            e.currentTarget.style.transform = 'translateY(-3px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            e.currentTarget.style.color = 'var(--accent-cyan)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
          title="Back to Top"
        >
          <ChevronUp size={22} />
        </button>

        {/* Social Icons */}
        <div style={{ display: 'flex', gap: '1.25rem' }}>
          <a
            href="https://github.com/ImFocused"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Github size={20} />
          </a>

          <a
            href="https://www.linkedin.com/in/prthm-jain"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-cyan)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Linkedin size={20} />
          </a>

          <a
            href="https://www.youtube.com/@Focusedalways"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: 'var(--text-muted)', transition: 'color 0.2s ease' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-pink)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            <Youtube size={20} />
          </a>
        </div>

        {/* Copyright Text */}
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '0.9rem',
            textAlign: 'center',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <span>© {new Date().getFullYear()} Pratham Jain. All rights reserved. Designed & Built with</span>
          <Heart size={15} color="var(--accent-pink)" fill="var(--accent-pink)" />
          <span>using React & Vite.</span>
        </p>
      </div>
    </footer>
  );
}
