import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import SkillTag from '../components/SkillTag.jsx';
import { getSkillGap } from '../services/api.js';
import { loadSelectedCareer, loadAssessment } from '../utils/storage.js';

export default function SkillGapPage() {
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchGap() {
      const career = loadSelectedCareer();
      const assessment = loadAssessment();

      if (!career) {
        setError('No career selected. Please go back to recommendations.');
        setLoading(false);
        return;
      }

      const userSkills = assessment?.skills || [];

      try {
        const result = await getSkillGap(career, userSkills);
        setData(result.skill_gap);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    }
    fetchGap();
  }, []);

  if (loading) {
    return (
      <div className="page-skill-gap">
        <Navbar />
        <main className="skill-gap-container">
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Analysing your skill gaps…</p>
          </div>
        </main>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="page-skill-gap">
        <Navbar />
        <main className="skill-gap-container">
          <div className="empty-state">
            <div className="empty-state-icon">⚠️</div>
            <h2 className="empty-state-title">Something went wrong</h2>
            <p className="empty-state-text">{error || 'Could not load skill gap data.'}</p>
            <button className="btn btn-primary" onClick={() => navigate('/recommendations')}>
              Back to Recommendations
            </button>
          </div>
        </main>
      </div>
    );
  }

  const {
    target_career,
    current_skills,
    missing_skills,
    recommended_skills,
    recommended_courses,
    learning_roadmap,
    readiness_percentage,
  } = data;

  return (
    <div className="page-skill-gap">
      <Navbar />
      <main className="skill-gap-container">
        <div className="page-header">
          <h1 className="page-title">Skill Gap Analysis</h1>
          <p className="page-subtitle">
            Your readiness profile for <strong>{target_career}</strong>
          </p>
        </div>

        {/* Readiness Overview */}
        <div className="readiness-card">
          <div className="readiness-header">
            <div>
              <h2 className="readiness-title">{target_career}</h2>
              <p className="readiness-subtitle">Overall Readiness Score</p>
            </div>
            <div className="readiness-score">
              <span className="readiness-number">{readiness_percentage}%</span>
            </div>
          </div>
          <div className="readiness-bar-track">
            <div
              className="readiness-bar-fill"
              style={{ width: `${readiness_percentage}%` }}
            />
          </div>
          <p className="readiness-note">
            {readiness_percentage >= 75
              ? 'Great profile! You already have most of the key skills.'
              : readiness_percentage >= 40
              ? 'Solid foundation! A focused learning plan will close the remaining gaps quickly.'
              : 'You\'re just getting started — follow the roadmap below to build towards this career.'}
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-overview-grid">
          {/* Current Skills */}
          <div className="skill-section-card">
            <div className="skill-section-header skill-section-current">
              <span className="skill-section-icon">✅</span>
              <h3>Skills You Have</h3>
              <span className="skill-count-badge">{current_skills.length}</span>
            </div>
            <div className="skill-tags">
              {current_skills.length > 0 ? (
                current_skills.map((s) => (
                  <SkillTag key={s} label={s} variant="current" />
                ))
              ) : (
                <p className="empty-skills-hint">
                  None of the required skills were detected yet — that's okay!
                </p>
              )}
            </div>
          </div>

          {/* Missing Skills */}
          <div className="skill-section-card">
            <div className="skill-section-header skill-section-missing">
              <span className="skill-section-icon">🎯</span>
              <h3>Skills to Acquire</h3>
              <span className="skill-count-badge">{missing_skills.length}</span>
            </div>
            <div className="skill-tags">
              {missing_skills.length > 0 ? (
                missing_skills.map((s) => (
                  <SkillTag key={s} label={s} variant="missing" />
                ))
              ) : (
                <p className="empty-skills-hint">You have all the required skills!</p>
              )}
            </div>
          </div>

          {/* Recommended Additional Skills */}
          {recommended_skills.length > 0 && (
            <div className="skill-section-card">
              <div className="skill-section-header skill-section-recommended">
                <span className="skill-section-icon">💡</span>
                <h3>Bonus Skills</h3>
                <span className="skill-count-badge">{recommended_skills.length}</span>
              </div>
              <div className="skill-tags">
                {recommended_skills.map((s) => (
                  <SkillTag key={s} label={s} variant="recommended" />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Recommended Courses */}
        <div className="gap-card">
          <h2 className="gap-card-title">📚 Recommended Courses</h2>
          <div className="courses-list">
            {recommended_courses.map((course, idx) => (
              <div key={idx} className="course-item">
                <span className="course-number">{idx + 1}</span>
                <span className="course-name">{course}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Roadmap */}
        <div className="gap-card">
          <h2 className="gap-card-title">🗺️ Learning Roadmap</h2>
          <div className="roadmap-list">
            {learning_roadmap.map((step, idx) => (
              <div key={idx} className="roadmap-step">
                <div className="roadmap-step-number">{idx + 1}</div>
                <div className="roadmap-step-content">
                  <p>{step}</p>
                </div>
                {idx < learning_roadmap.length - 1 && (
                  <div className="roadmap-connector" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="gap-actions">
          <button
            className="btn btn-outline"
            onClick={() => navigate('/recommendations')}
          >
            ← Back to Recommendations
          </button>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/assessment')}
          >
            Retake Assessment
          </button>
        </div>
      </main>
    </div>
  );
}
