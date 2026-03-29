const BASE_URL = 'http://localhost:5000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

export function registerUser(payload) {
  return request('/register', { method: 'POST', body: JSON.stringify(payload) });
}

export function loginUser(payload) {
  return request('/login', { method: 'POST', body: JSON.stringify(payload) });
}

export function submitAssessment(payload) {
  return request('/assessment', { method: 'POST', body: JSON.stringify(payload) });
}

export function getRecommendations(userId) {
  return request(`/recommendations?user_id=${userId}`);
}

export function getSkillGap(targetCareer, userSkills) {
  const skillsParam = encodeURIComponent(userSkills.join(','));
  const careerParam = encodeURIComponent(targetCareer);
  return request(`/skill-gap?target_career=${careerParam}&user_skills=${skillsParam}`);
}
