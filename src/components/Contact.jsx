import React, { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Youtube, Copy, Check } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('prathamjainpbj2306@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Contact Me</h2>
          <p>Let's talk about projects, ideas, or collaborations.</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            maxWidth: '960px',
            margin: '0 auto',
          }}
        >
          {/* Left Info */}
          <div
            className="glass-card"
            style={{
              padding: '2rem',
              borderRadius: '16px',
            }}
          >
            <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '0.8rem', fontWeight: 700 }}>
              Let’s Connect
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '1.75rem' }}>
              Feel free to send a message or email directly. I'll get back to you as soon as possible!
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '12px 16px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-glass)',
                marginBottom: '1.5rem',
              }}
            >
              <div>
                <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Email
                </span>
                <span style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 500 }}>
                  prathamjainpbj2306@gmail.com
                </span>
              </div>
              <button
                onClick={handleCopyEmail}
                style={{
                  background: 'none',
                  border: 'none',
                  color: copied ? 'var(--accent-emerald)' : 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px',
                }}
                title="Copy Email"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href="https://github.com/ImFocused"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>

              <a
                href="https://www.linkedin.com/in/prthm-jain"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill"
              >
                <Linkedin size={16} color="var(--accent-cyan)" />
                <span>LinkedIn</span>
              </a>

              <a
                href="https://www.youtube.com/@Focusedalways"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill"
              >
                <Youtube size={16} />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          {/* Right Minimal Form */}
          <div
            className="glass-card"
            style={{
              padding: '2rem',
              borderRadius: '16px',
            }}
          >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <input
                  type="email"
                  required
                  placeholder="Your Email Address"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <textarea
                  rows={4}
                  required
                  placeholder="Your Message"
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    borderRadius: '10px',
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid var(--border-glass)',
                    color: '#fff',
                    fontSize: '0.9rem',
                    outline: 'none',
                    resize: 'none',
                    fontFamily: 'inherit',
                  }}
                />
              </div>

              <button type="submit" className="btn-primary" style={{ padding: '12px' }}>
                <Send size={16} />
                <span>Send Message</span>
              </button>

              {submitted && (
                <p style={{ color: 'var(--accent-emerald)', fontSize: '0.88rem', textAlign: 'center' }}>
                  ✅ Message sent successfully!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
