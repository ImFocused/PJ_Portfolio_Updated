import React from 'react';
import { Award, ExternalLink, Download, Linkedin } from 'lucide-react';

export default function Certifications() {
  const certList = [
    {
      title: "Use Generative AI for Software Development",
      issuer: "IBM",
      date: "June 2025",
      pdfUrl: "ibm_certi.pdf",
    },
    {
      title: "AI Skills Passport",
      issuer: "Microsoft + EY",
      date: "July 2025",
      pdfUrl: "Microsoftey_certi.pdf",
    },
    {
      title: "Foundation of Python",
      issuer: "Infosys",
      date: "Nov 2024",
      pdfUrl: "infosyspython.pdf",
    },
    {
      title: "AI + Sustainability Job Readiness",
      issuer: "1M1B + IBM",
      date: "Aug 2025",
      pdfUrl: "1m1bibmskils.pdf",
    },
    {
      title: "DevOps Decode",
      issuer: "EXCELR",
      date: "July 2025",
      pdfUrl: "excelr_certi.pdf",
    },
  ];

  return (
    <section id="certifications">
      <div className="container">
        <div className="section-title">
          <h2>Certifications</h2>
          <p>Verified certificates and training achievements.</p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '2.5rem',
          }}
        >
          {certList.map((cert, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: '1.25rem 1.5rem',
                borderRadius: '14px',
                display: 'flex',
                flexDirection: 'column',
                justify: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--accent-cyan)', fontWeight: 600 }}>
                    {cert.issuer}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {cert.date}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 600, marginBottom: '1rem' }}>
                  {cert.title}
                </h3>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                <a
                  href={cert.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                  style={{ flex: 1, padding: '7px', fontSize: '0.82rem' }}
                >
                  <span>View PDF</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center' }}>
          <a
            href="https://www.linkedin.com/in/prthm-jain"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ padding: '10px 24px', fontSize: '0.9rem' }}
          >
            <Linkedin size={18} />
            <span>More Certificates on LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
