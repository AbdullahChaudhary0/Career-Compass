import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import RecommendationCard from '../components/RecommendationCard.jsx';
import { loadRecommendations, loadUser, saveSelectedCareer } from '../utils/storage.js';

export default function RecommendationsPage() {
  const navigate = useNavigate();
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const stored = loadRecommendations();
    if (stored) setRecommendations(stored);
  }, []);

  function handleViewSkillGap(careerName) {
    saveSelectedCareer(careerName);
    navigate('/skill-gap');
  }

  return (
    <div className="page-recommendations">
      <Navbar />
      <main className="recommendations-container">
        <div className="page-header">
          <h1 className="page-title">Your Career Recommendations</h1>
          <p className="page-subtitle">
            Based on your assessment, here are your top career matches ranked by compatibility.
          </p>
        </div>

        {recommendations.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🧭</div>
            <h2 className="empty-state-title">No recommendations yet</h2>
            <p className="empty-state-text">
              Complete the career assessment to see your personalised career matches.
            </p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/assessment')}
            >
              Take Assessment
            </button>
          </div>
        ) : (
          <div className="rec-grid">
            {recommendations.map((career, idx) => (
              <RecommendationCard
                key={career.career_name}
                career={career}
                rank={idx}
                onViewSkillGap={handleViewSkillGap}
              />
            ))}
          </div>
        )}

        {recommendations.length > 0 && (
          <div className="rec-actions">
            <button
              className="btn btn-outline"
              onClick={() => navigate('/assessment')}
            >
              Retake Assessment
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
