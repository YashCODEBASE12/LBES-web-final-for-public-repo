import React from 'react';
import SectionTitle from './SectionTitle';

// SVG Icons
const BriefcaseIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const PersonIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const RocketIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
  </svg>
);

const GraduationCapIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const users = [
  {
    title: "Funded Trader",
    description: "Maximize your edge. Protect your funded account.",
    icon: BriefcaseIcon,
    colorClass: "purple",
    position: "ecosystem-node-tl"
  },
  {
    title: "Personal Trader",
    description: "Trade your own capital with a professional system.",
    icon: PersonIcon,
    colorClass: "cyan",
    position: "ecosystem-node-tr"
  },
  {
    title: "Founder",
    description: "Build, scale and manage your portfolio with precision.",
    icon: RocketIcon,
    colorClass: "blue",
    position: "ecosystem-node-bl"
  },
  {
    title: "Student",
    description: "Learn the right process and build long-term consistency.",
    icon: GraduationCapIcon,
    colorClass: "pink",
    position: "ecosystem-node-br"
  }
];

const connectionLines = [
  { className: 'ecosystem-line-tl', delay: '0s' },
  { className: 'ecosystem-line-tr', delay: '1.25s' },
  { className: 'ecosystem-line-bl', delay: '2.5s' },
  { className: 'ecosystem-line-br', delay: '3.75s' },
];

function EcosystemNode({ title, description, icon: Icon, colorClass, position }) {
  return (
    <div className={`ecosystem-node ${position} ecosystem-${colorClass}`}>
      <div className="ecosystem-node-icon">
        <Icon className="w-7 h-7" strokeWidth={1.5} />
      </div>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function WhoUsesSection() {
  return (
    <section className="relative py-24 md:py-32 bg-transparent">
      <div className="container mx-auto px-6 lg:px-8 relative z-10 max-w-[1440px]">
        <SectionTitle
          title="Who Uses LBES"
          subtitle="For every type of serious trader."
          className="mb-16"
        />

        <div className="ecosystem-wrap">
          <div className="ecosystem-field" aria-hidden="true">
            {connectionLines.map((line) => (
              <span key={line.className} className={`ecosystem-line ${line.className}`} style={{ animationDelay: line.delay }} />
            ))}
          </div>

          <div className="ecosystem-core">
            <span>LBES</span>
            <strong>AI EXECUTION OS</strong>
          </div>

          {users.map((user) => (
            <EcosystemNode key={user.title} {...user} />
          ))}
        </div>
      </div>
    </section>
  );
}
