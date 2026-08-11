import React from 'react';
import { User, Code2, Zap, Users, Sparkles } from 'lucide-react';

export default function About() {
  const highlights = [
    { title: "Full-Stack Web Dev", text: "HTML, CSS, JS, React, Node.js basics & Java." },
    { title: "Sustainable Tech", text: "Energy-Generating Tiles system & green hardware." },
    { title: "Hackathons & Leadership", text: "Led development teams to build rapid prototypes." },
    { title: "Fitness & Content", text: "Tech content creation, video editing & active fitness." },
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="section-title">
          <h2>About Me</h2>
          <p>Final Year CS Student passionate about creating impactful digital solutions.</p>
        </div>

        <div
          className="glass-card"
          style={{
            padding: '2rem 2.5rem',
            borderRadius: '20px',
            marginBottom: '2rem',
            maxWidth: '900px',
            margin: '0 auto 2.5rem',
          }}
        >
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.8, textAlign: 'center' }}>
            I’m <strong style={{ color: '#fff' }}>Pratham Jain</strong>, a Final-Year Computer Science and Engineering student at <span style={{ color: 'var(--accent-cyan)' }}>Walchand Institute of Technology</span>.
            I enjoy building innovative web projects—from AI Campus Placement Platform to sustainable hardware systems—combining technology with practical creativity.
          </p>
        </div>

        {/* Minimal Highlight Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {highlights.map((h, i) => (
            <div
              key={i}
              className="glass-card"
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: '14px',
                textAlign: 'left',
              }}
            >
              <h4 style={{ fontSize: '1.05rem', fontWeight: 600, color: '#fff', marginBottom: '6px' }}>
                {h.title}
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                {h.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
