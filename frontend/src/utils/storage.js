const KEYS = {
  user: 'cc_user',
  assessment: 'cc_assessment',
  recommendations: 'cc_recommendations',
  selectedCareer: 'cc_selected_career',
};

export function saveUser(user) {
  localStorage.setItem(KEYS.user, JSON.stringify(user));
}

export function loadUser() {
  try {
    const raw = localStorage.getItem(KEYS.user);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function removeUser() {
  localStorage.removeItem(KEYS.user);
}

export function saveAssessment(data) {
  localStorage.setItem(KEYS.assessment, JSON.stringify(data));
}

export function loadAssessment() {
  try {
    const raw = localStorage.getItem(KEYS.assessment);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveRecommendations(data) {
  localStorage.setItem(KEYS.recommendations, JSON.stringify(data));
}

export function loadRecommendations() {
  try {
    const raw = localStorage.getItem(KEYS.recommendations);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSelectedCareer(career) {
  localStorage.setItem(KEYS.selectedCareer, career);
}

export function loadSelectedCareer() {
  return localStorage.getItem(KEYS.selectedCareer) || null;
}

export function clearAll() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
}
