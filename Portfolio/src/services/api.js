const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || 'https://portfolio-backend-7eqz.onrender.com'
).replace(/\/+$/, '');

export function isTokenValid(token = localStorage.getItem('portfolio_jwt')) {
  if (!token) return false;
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return false;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(atob(base64));
    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function getToken() {
  const token = localStorage.getItem('portfolio_jwt') || '';
  if (!token) return '';
  if (!isTokenValid(token)) {
    localStorage.removeItem('portfolio_jwt');
    localStorage.removeItem('portfolio_username');
    return '';
  }
  return token;
}

export function setToken(token) {
  if (token) localStorage.setItem('portfolio_jwt', token);
  else localStorage.removeItem('portfolio_jwt');
}

export function getStoredAdminId() {
  return localStorage.getItem('portfolio_admin_id') || '';
}

export function setStoredAdminId(id) {
  if (id) localStorage.setItem('portfolio_admin_id', id);
  else localStorage.removeItem('portfolio_admin_id');
}

export function getStoredUsername() {
  return localStorage.getItem('portfolio_username') || '';
}

export function setStoredUsername(username) {
  if (username) localStorage.setItem('portfolio_username', username);
  else localStorage.removeItem('portfolio_username');
}

async function request(path, options = {}, requiresAuth = false) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (requiresAuth) {
    const token = getToken();
    if (!token) {
      const err = new Error('Authentication required. Please log in.');
      err.status = 401;
      throw err;
    }
    headers['Authorization'] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const text = await res.text();
      if (text) {
        try {
          const json = JSON.parse(text);
          message = json.message || text;
        } catch {
          message = text;
        }
      }
    } catch { }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  const contentType = res.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return res.json();
  }
  return res.text();
}

export const authApi = {
  updatePassword: (username, password) =>
    request('/auth/update/pwrd', {
      method: 'PATCH',
      body: JSON.stringify({ username, password }),
    }),

  login: async (username, password) => {
    const res = await request('/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
    const token = res?.data;
    if (!token) {
      throw new Error(res?.message || 'Login failed: no token returned');
    }
    setToken(token);
    setStoredUsername(username);
    return res;
  },

  logout: () => {
    setToken('');
    setStoredUsername('');
  },
};

export const portfolioApi = {
  // Public endpoints
  getById: (id) => request(`/admin/${encodeURIComponent(id)}`),

  getByFullName: (fullName) =>
    request(`/admin/name/${encodeURIComponent(fullName)}`),

  // Authenticated endpoints

  createAdmin: (payload) =>
    request('/admin', { method: 'POST', body: JSON.stringify(payload) }, true),

  updateDetails: (id, payload) =>
    request(`/admin/${encodeURIComponent(id)}/details`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }, true),

  updateSocialMedia: (id, payload) =>
    request(`/admin/${encodeURIComponent(id)}/social-media`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }, true),

  // Skills
  getSkills: (id) =>
    request(`/admin/${encodeURIComponent(id)}/skills`, {}, true),

  addSkill: (id, skill) =>
    request(`/admin/${encodeURIComponent(id)}/skills`, {
      method: 'POST',
      body: JSON.stringify(skill),
    }, true),

  updateSkills: (id, skills) =>
    request(`/admin/${encodeURIComponent(id)}/skills`, {
      method: 'PUT',
      body: JSON.stringify(skills),
    }, true),

  deleteSkill: (id, skillId) =>
    request(`/admin/${encodeURIComponent(id)}/skills/${skillId}`, {
      method: 'DELETE',
    }, true),

  // Education
  getEducation: (id) =>
    request(`/admin/${encodeURIComponent(id)}/education`, {}, true),

  addEducation: (id, edu) =>
    request(`/admin/${encodeURIComponent(id)}/education`, {
      method: 'POST',
      body: JSON.stringify(edu),
    }, true),

  updateEducation: (id, eduId, edu) =>
    request(`/admin/${encodeURIComponent(id)}/education/${eduId}`, {
      method: 'PUT',
      body: JSON.stringify(edu),
    }, true),

  deleteEducation: (id, eduId) =>
    request(`/admin/${encodeURIComponent(id)}/education/${eduId}`, {
      method: 'DELETE',
    }, true),

  // Experience
  getExperience: (id) =>
    request(`/admin/${encodeURIComponent(id)}/experience`, {}, true),

  addExperience: (id, exp) =>
    request(`/admin/${encodeURIComponent(id)}/experience`, {
      method: 'POST',
      body: JSON.stringify(exp),
    }, true),

  updateExperience: (id, expId, exp) =>
    request(`/admin/${encodeURIComponent(id)}/experience/${expId}`, {
      method: 'PUT',
      body: JSON.stringify(exp),
    }, true),

  deleteExperience: (id, expId) =>
    request(`/admin/${encodeURIComponent(id)}/experience/${expId}`, {
      method: 'DELETE',
    }, true),

  // Projects
  getProjects: (id) =>
    request(`/admin/${encodeURIComponent(id)}/projects`, {}, true),

  addProject: (id, project) =>
    request(`/admin/${encodeURIComponent(id)}/projects`, {
      method: 'POST',
      body: JSON.stringify(project),
    }, true),

  updateProject: (id, projectId, project) =>
    request(`/admin/${encodeURIComponent(id)}/projects/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(project),
    }, true),

  deleteProject: (id, projectId) =>
    request(`/admin/${encodeURIComponent(id)}/projects/${projectId}`, {
      method: 'DELETE',
    }, true),

  // Certificates
  getCertificates: (id) =>
    request(`/admin/${encodeURIComponent(id)}/certificates`, {}, true),

  addCertificate: (id, cert) =>
    request(`/admin/${encodeURIComponent(id)}/certificates`, {
      method: 'POST',
      body: JSON.stringify(cert),
    }, true),

  updateCertificate: (id, certificateId, cert) =>
    request(`/admin/${encodeURIComponent(id)}/certificates/${certificateId}`, {
      method: 'PUT',
      body: JSON.stringify(cert),
    }, true),

  deleteCertificate: (id, certificateId) =>
    request(`/admin/${encodeURIComponent(id)}/certificates/${certificateId}`, {
      method: 'DELETE',
    }, true),
};
