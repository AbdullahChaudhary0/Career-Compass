import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import ProgressBar from '../components/ProgressBar.jsx';
import { submitAssessment } from '../services/api.js';
import { loadUser, saveAssessment, saveRecommendations } from '../utils/storage.js';

const TOTAL_STEPS = 8;

const TECHNICAL_SKILLS = [
  // Core Programming
  'Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C Programming', 'R', 'Swift', 'Kotlin',
  // Web & Frontend
  'HTML/CSS', 'React', 'Vue.js', 'Angular', 'Node.js',
  // Data Science & ML
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'NLP',
  'Computer Vision', 'Neural Networks', 'Statistics', 'Data Analysis', 'Pandas', 'NumPy',
  // Data Engineering & BI
  'SQL', 'Apache Spark', 'Kafka', 'Airflow', 'Power BI', 'Tableau', 'Excel',
  'Business Intelligence', 'ETL',
  // Cloud & DevOps
  'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Terraform', 'DevOps',
  'CI/CD', 'Jenkins', 'Ansible', 'Linux', 'Monitoring', 'Automation',
  // Security
  'Networking', 'Ethical Hacking', 'Penetration Testing', 'SIEM',
  'Incident Response', 'Web Application Security', 'Cryptography',
  // Mobile & Emerging
  'React Native', 'Flutter', 'Unity', 'Unreal Engine',
  'Solidity', 'Web3', 'Smart Contracts', 'XR Development', '3D Modelling',
  // Design & UX
  'Figma', 'Adobe Photoshop', 'Adobe Illustrator', 'Adobe After Effects',
  'UI Design', 'User Research', 'Prototyping', 'Wireframing',
  'Motion Design', 'Design Systems', 'Interaction Design',
  // Marketing
  'SEO', 'Google Analytics', 'Social Media Marketing', 'Copywriting',
  'Content Marketing', 'Brand Strategy', 'Campaign Management',
  // Finance
  'Financial Modelling', 'Valuation', 'Bloomberg', 'Risk Management',
  'Probability Theory', 'Stochastic Modelling', 'Financial Mathematics', 'Actuarial Science',
  // Business & Strategy
  'Product Management', 'Agile', 'Scrum', 'Roadmapping', 'Stakeholder Management',
  'Project Management', 'Risk Assessment', 'Change Management',
  'Business Analysis', 'Process Mapping', 'Requirements Gathering',
  'Business Development', 'Lean Startup', 'Fundraising',
  // Operations & HR
  'Supply Chain Management', 'ERP Systems', 'Logistics', 'Forecasting',
  'Lean / Six Sigma', 'Recruiting', 'Employee Relations', 'Performance Management',
  // Engineering
  'MATLAB', 'CAD', 'SolidWorks', 'AutoCAD', 'Structural Analysis',
  'Control Systems', 'PCB Design', 'ROS', 'Arduino', 'Thermodynamics',
  'Signal Processing', 'Microcontrollers', 'RTOS', 'CFD',
  'Kinematics', 'Aerodynamics', 'Biomechanics', 'FEA',
  // Life Sciences
  'Bioinformatics', 'Genomics', 'Clinical Research', 'GIS',
  'Environmental Assessment', 'Laboratory Techniques', 'Pharmacology',
  'Chemistry', 'Drug Discovery', 'Biostatistics', 'Field Research',
  // Research & Education
  'Research Methodology', 'Academic Writing', 'Curriculum Design', 'LMS',
  'E-learning Development', 'Teaching', 'Assessment Design',
  // Sustainability
  'Sustainability', 'Carbon Analysis', 'ESG Reporting', 'Life Cycle Assessment',
  // General Dev
  'Git', 'System Design', 'Data Structures', 'Algorithms', 'REST APIs',
].sort();

const INTERESTS = [
  'Technology', 'AI', 'Data', 'Business', 'Security', 'Cloud',
  'Research', 'Management', 'Design', 'Finance',
  'Healthcare', 'Engineering', 'Science', 'Marketing',
  'Education', 'Environment', 'Creative', 'Blockchain', 'Mobile', 'Gaming',
];

function StepWrapper({ title, subtitle, children }) {
  return (
    <div className="quiz-step">
      <h2 className="quiz-step-title">{title}</h2>
      {subtitle && <p className="quiz-step-subtitle">{subtitle}</p>}
      <div className="quiz-step-body">{children}</div>
    </div>
  );
}

export default function AssessmentPage() {
  const navigate = useNavigate();
  const user = loadUser();

  const [step, setStep] = useState(1);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    cgpa: '',
    qualification: '',
    degree: '',
    skills: [],
    interests: [],
    experience: '',
    work_preference: '',
    preferred_work_type: '',
  });

  function set(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function toggleList(field, value) {
    setForm((prev) => {
      const list = prev[field];
      return {
        ...prev,
        [field]: list.includes(value)
          ? list.filter((v) => v !== value)
          : [...list, value],
      };
    });
  }

  function validateStep() {
    switch (step) {
      case 1:
        if (!form.cgpa || isNaN(parseFloat(form.cgpa))) return 'Please enter a valid CGPA.';
        if (parseFloat(form.cgpa) < 0 || parseFloat(form.cgpa) > 4)
          return 'CGPA must be between 0 and 4.';
        break;
      case 2:
        if (!form.qualification) return 'Please select your qualification.';
        break;
      case 3:
        if (!form.degree.trim()) return 'Please enter your degree.';
        break;
      case 4:
        if (form.skills.length === 0) return 'Please select at least one skill.';
        break;
      case 5:
        if (form.interests.length === 0) return 'Please select at least one interest.';
        break;
      case 6:
        if (!form.experience) return 'Please select your experience level.';
        break;
      case 7:
        if (!form.work_preference) return 'Please select your preferred work environment.';
        break;
      case 8:
        if (!form.preferred_work_type) return 'Please select your preferred work type.';
        break;
    }
    return null;
  }

  function nextStep() {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    setStep((s) => s + 1);
  }

  function prevStep() {
    setError('');
    setStep((s) => s - 1);
  }

  async function handleSubmit() {
    const err = validateStep();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    try {
      const payload = { ...form, user_id: user.id, cgpa: parseFloat(form.cgpa) };
      const data = await submitAssessment(payload);
      saveAssessment(form);
      saveRecommendations(data.recommendations);
      navigate('/recommendations');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function renderStep() {
    switch (step) {
      case 1:
        return (
          <StepWrapper title="What is your CGPA?" subtitle="Enter your cumulative grade point average (0.0 – 4.0)">
            <input
              type="number"
              className="form-input"
              placeholder="e.g. 3.5"
              min="0"
              max="4"
              step="0.01"
              value={form.cgpa}
              onChange={(e) => set('cgpa', e.target.value)}
            />
          </StepWrapper>
        );
      case 2:
        return (
          <StepWrapper title="What is your highest qualification?" subtitle="Select the level that best applies">
            {['High School', 'Diploma', 'Bachelor\'s', 'Master\'s', 'PhD'].map((q) => (
              <label key={q} className={`radio-option ${form.qualification === q ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="qualification"
                  value={q}
                  checked={form.qualification === q}
                  onChange={() => set('qualification', q)}
                />
                {q}
              </label>
            ))}
          </StepWrapper>
        );
      case 3:
        return (
          <StepWrapper title="What is your degree or field of study?" subtitle="Enter your degree or major">
            <input
              type="text"
              className="form-input"
              placeholder="e.g. Computer Science, Business Administration"
              value={form.degree}
              onChange={(e) => set('degree', e.target.value)}
            />
          </StepWrapper>
        );
      case 4:
        return (
          <StepWrapper title="Select your technical skills" subtitle="Choose all skills you have experience with">
            <div className="checkbox-grid">
              {TECHNICAL_SKILLS.map((skill) => (
                <label
                  key={skill}
                  className={`checkbox-option ${form.skills.includes(skill) ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={form.skills.includes(skill)}
                    onChange={() => toggleList('skills', skill)}
                  />
                  {skill}
                </label>
              ))}
            </div>
          </StepWrapper>
        );
      case 5:
        return (
          <StepWrapper title="What are your interests?" subtitle="Select all areas that excite you">
            <div className="checkbox-grid">
              {INTERESTS.map((interest) => (
                <label
                  key={interest}
                  className={`checkbox-option ${form.interests.includes(interest) ? 'selected' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={form.interests.includes(interest)}
                    onChange={() => toggleList('interests', interest)}
                  />
                  {interest}
                </label>
              ))}
            </div>
          </StepWrapper>
        );
      case 6:
        return (
          <StepWrapper title="What is your experience level?" subtitle="How would you describe your professional experience?">
            {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
              <label key={level} className={`radio-option ${form.experience === level ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="experience"
                  value={level}
                  checked={form.experience === level}
                  onChange={() => set('experience', level)}
                />
                <div>
                  <strong>{level}</strong>
                  <span className="option-hint">
                    {level === 'Beginner' && ' — Student or < 1 year of work experience'}
                    {level === 'Intermediate' && ' — 1–3 years of work experience'}
                    {level === 'Advanced' && ' — 3+ years of work experience'}
                  </span>
                </div>
              </label>
            ))}
          </StepWrapper>
        );
      case 7:
        return (
          <StepWrapper title="Preferred work environment?" subtitle="Where do you see yourself thriving?">
            {['Research', 'Corporate', 'Startup', 'Freelance'].map((env) => (
              <label key={env} className={`radio-option ${form.work_preference === env ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="work_preference"
                  value={env}
                  checked={form.work_preference === env}
                  onChange={() => set('work_preference', env)}
                />
                <div>
                  <strong>{env}</strong>
                  <span className="option-hint">
                    {env === 'Research' && ' — Academic or R&D lab environment'}
                    {env === 'Corporate' && ' — Established companies and enterprises'}
                    {env === 'Startup' && ' — Fast-paced, high-growth companies'}
                    {env === 'Freelance' && ' — Independent, project-based work'}
                  </span>
                </div>
              </label>
            ))}
          </StepWrapper>
        );
      case 8:
        return (
          <StepWrapper title="Preferred work type?" subtitle="What kind of work do you enjoy most?">
            {['Analytical', 'Creative', 'Management', 'Technical', 'Scientific'].map((type) => (
              <label key={type} className={`radio-option ${form.preferred_work_type === type ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="preferred_work_type"
                  value={type}
                  checked={form.preferred_work_type === type}
                  onChange={() => set('preferred_work_type', type)}
                />
                <div>
                  <strong>{type}</strong>
                  <span className="option-hint">
                    {type === 'Analytical' && ' — Data, finance, research, and problem-solving'}
                    {type === 'Creative' && ' — Design, content, games, and building new things'}
                    {type === 'Management' && ' — Leading teams, strategy, and planning'}
                    {type === 'Technical' && ' — Engineering, hardware, and hands-on building'}
                    {type === 'Scientific' && ' — Experiments, discovery, and academic research'}
                  </span>
                </div>
              </label>
            ))}
          </StepWrapper>
        );
      default:
        return null;
    }
  }

  return (
    <div className="page-assessment">
      <Navbar />
      <main className="assessment-container">
        <div className="assessment-card">
          <div className="assessment-header">
            <h1 className="assessment-main-title">Career Assessment Quiz</h1>
            <p className="assessment-main-subtitle">
              Answer {TOTAL_STEPS} quick questions to get your personalised career recommendations.
            </p>
          </div>

          <ProgressBar current={step} total={TOTAL_STEPS} />

          {error && <div className="alert alert-error mt-sm">{error}</div>}

          <div className="quiz-content">{renderStep()}</div>

          <div className="quiz-nav">
            {step > 1 && (
              <button className="btn btn-outline" onClick={prevStep} disabled={loading}>
                ← Back
              </button>
            )}
            {step < TOTAL_STEPS ? (
              <button className="btn btn-primary" onClick={nextStep}>
                Next →
              </button>
            ) : (
              <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Analysing…' : 'Get My Recommendations 🚀'}
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
