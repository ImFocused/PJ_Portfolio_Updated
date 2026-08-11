import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projectList = [
    {
      id: 1,
      title: "TicTacToe Game",
      description: "Classic two-player strategy game built with HTML, CSS, and JS.",
      image: "tictactoe.webp",
      tags: ["HTML", "CSS", "JS"],
      liveUrl: "https://imfocused.github.io/TicTacToe/",
      githubUrl: "https://github.com/ImFocused/TicTacToe",
    },
    {
      id: 2,
      title: "RockPaperScissors Game",
      description: "Interactive two-player hand game with dynamic game rules & score.",
      image: "rockpapersci.webp",
      tags: ["HTML", "CSS", "JS"],
      liveUrl: "https://imfocused.github.io/RockPaperScissors-Game/",
      githubUrl: "https://github.com/ImFocused/RockPaperScissors-Game",
    },
    {
      id: 3,
      title: "Currency Converter",
      description: "Utility tool converting currencies using real-time exchange rate API.",
      image: "currency.avif",
      tags: ["HTML", "CSS", "JS", "API"],
      liveUrl: "https://imfocused.github.io/CurrencyConverter/",
      githubUrl: "https://github.com/ImFocused/CurrencyConverter",
    },
  ];

  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <h2>Projects</h2>
          <p>Web applications and games built with clean code.</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginBottom: '2.5rem',
          }}
        >
          {projectList.map((proj) => (
            <div
              key={proj.id}
              className="glass-card"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ height: '180px', overflow: 'hidden' }}>
                <img
                  src={proj.image}
                  alt={proj.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              </div>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '0.4rem', fontWeight: 600 }}>
                  {proj.title}
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  {proj.description}
                </p>

                <div style={{ display: 'flex', gap: '6px', marginBottom: '1.25rem' }}>
                  {proj.tags.map((t, i) => (
                    <span key={i} className="glass-pill" style={{ fontSize: '0.75rem', padding: '3px 8px' }}>
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                  <a
                    href={proj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ flex: 1, padding: '8px', fontSize: '0.85rem' }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={14} />
                  </a>

                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ padding: '8px 12px' }}
                    title="GitHub Repository"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a
            href="https://github.com/ImFocused"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            <Github size={18} />
            <span>More Repositories on GitHub</span>
          </a>
        </div>
      </div>
    </section>
  );
}
