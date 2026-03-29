import React from 'react';

export default function RecommendationCard({ career, rank, onViewSkillGap }) {
  const {
    career_name,
    match_percentage,
    short_description,
    salary_range,
    job_growth,
    required_skills = [],
  } = career;

  const rankLabels = ['Top Match', '2nd Match', '3rd Match'];
  const rankClasses = ['rank-gold', 'rank-silver', 'rank-bronze'];

  return (
    <div className={`rec-card ${rankClasses[rank] || ''}`}>
      <div className="rec-card-header">
        <div className="rec-rank-badge">{rankLabels[rank] || `#${rank + 1}`}</div>
        <div className="rec-match">
          <span className="rec-match-number">{match_percentage}%</span>
          <span className="rec-match-label">Match</span>
        </div>
      </div>

      <div className="rec-match-bar">
        <div className="rec-match-fill" style={{ width: `${match_percentage}%` }} />
      </div>

      <h3 className="rec-title">{career_name}</h3>
      <p className="rec-description">{short_description}</p>

      <div className="rec-meta">
        <div className="rec-meta-item">
          <span className="rec-meta-icon">💰</span>
          <div>
            <div className="rec-meta-label">Salary Range</div>
            <div className="rec-meta-value">{salary_range}</div>
          </div>
        </div>
        <div className="rec-meta-item">
          <span className="rec-meta-icon">📈</span>
          <div>
            <div className="rec-meta-label">Job Growth</div>
            <div className="rec-meta-value">{job_growth}</div>
          </div>
        </div>
      </div>

      {required_skills.length > 0 && (
        <div className="rec-skills">
          <div className="rec-skills-label">Key Skills</div>
          <div className="skill-tags">
            {required_skills.slice(0, 5).map((skill) => (
              <span key={skill} className="skill-tag skill-tag-required">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <button
        className="btn btn-primary btn-full mt-md"
        onClick={() => onViewSkillGap(career_name)}
      >
        View Skill Gap Analysis
      </button>
    </div>
  );
}
