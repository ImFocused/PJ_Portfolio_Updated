import React from 'react';

export default function Skills() {
  const skillGroups = [
    {
      category: "FrontEnd",
      skills: [
        { name: "HTML", level: "70%" },
        { name: "CSS", level: "80%" },
        { name: "JavaScript", level: "80%" },
        { name: "React", level: "75%" },
      ],
    },
    {
      category: "BackEnd & Data",
      skills: [
        { name: "Java", level: "70%" },
        { name: "Python", level: "60%" },
        { name: "MySQL", level: "70%" },
        { name: "Node / Express", level: "70%" },
      ],
    },
    {
      category: "Tools",
      skills: [
        { name: "Git & GitHub", level: "85%" },
        { name: "VS Code", level: "90%" },
        { name: "Figma", level: "80%" },
      ],
    },
    {
      category: "Creative",
      skills: [
        { name: "Content Creation", level: "90%" },
        { name: "Video Editing", level: "80%" },
        { name: "Photography", level: "80%" },
      ],
    },
  ];

  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <h2>Skills & Expertise</h2>
          <p>Technologies, tools, and creative mediums I work with.</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {skillGroups.map((group, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '1.5rem',
                borderRadius: '16px',
              }}
            >
              <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-cyan)', marginBottom: '1.25rem', fontWeight: 600 }}>
                {group.category}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                {group.skills.map((skill, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 500 }}>
                      {skill.name}
                    </span>
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-code)',
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '2px 8px',
                        borderRadius: '6px',
                      }}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
