import React from 'react';

const STEPS = [
  {
    icon: '📝',
    title: 'Register Account',
    description:
      'Create your free account in seconds. No credit card needed — just your email and a password.',
  },
  {
    icon: '🎯',
    title: 'Take Career Assessment',
    description:
      'Answer a short quiz about your skills, interests, qualifications, and work preferences.',
  },
  {
    icon: '🤖',
    title: 'Get AI Career Recommendations',
    description:
      'Our AI engine scores your profile against six in-demand career paths and returns your top 3 matches.',
  },
  {
    icon: '📈',
    title: 'View Skill Gap Analysis',
    description:
      'See exactly which skills you already have, what you are missing, and get a personalised learning roadmap.',
  },
];

export default function HowItWorks() {
  return (
    <section className="how-it-works" id="how-it-works">
      <div className="section-header">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">
          Go from confused to career-ready in four simple steps.
        </p>
      </div>
      <div className="steps-grid">
        {STEPS.map((step, idx) => (
          <div key={idx} className="step-card">
            <div className="step-number">{idx + 1}</div>
            <div className="step-icon">{step.icon}</div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-description">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
