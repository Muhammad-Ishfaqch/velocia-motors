const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

const TOKEN_KEY = 'velocia_access_token';
const REFRESH_KEY = 'velocia_refresh_token';

export const tokenStore = {
  getAccess: () => localStorage.getItem(TOKEN_KEY),
  getRefresh: () => localStorage.getItem(REFRESH_KEY),
  set: (access, refresh) => {
    if (access) localStorage.setItem(TOKEN_KEY, access);
    if (refresh) localStorage.setItem(REFRESH_KEY, refresh);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
  },
};

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = { ...(options.headers || {}) };
  if (!isFormData) headers['Content-Type'] = 'application/json';
  const access = tokenStore.getAccess();
  if (access && !options.skipAuth) headers['Authorization'] = `Bearer ${access}`;

  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  } catch (networkError) {
    throw { success: false, offline: true, message: 'Unable to reach the server. Please check your connection and try again.' };
  }
  const data = await response.json().catch(() => ({ success: false, message: 'Invalid server response.' }));
  if (!response.ok) throw data;
  return data;
}

function toFormData(payload) {
  const fd = new FormData();
  Object.entries(payload).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') fd.append(key, value);
  });
  return fd;
}

export const api = {
  vehicles: (params = {}) => { const q = new URLSearchParams(params); return request(`/vehicles/${q.toString() ? `?${q}` : ''}`); },
  vehicle: (slug) => request(`/vehicles/${slug}/`),
  compare: (vehicle_ids) => request('/vehicles/compare/', { method: 'POST', body: JSON.stringify({ vehicle_ids }) }),
  configure: (slug, options) => request(`/vehicles/${slug}/configure/`, { method: 'POST', body: JSON.stringify({ options }) }),
  matcher: (payload) => request('/matcher/', { method: 'POST', body: JSON.stringify(payload) }),
  finance: (payload) => request('/financing/calculate/', { method: 'POST', body: JSON.stringify(payload) }),
  testDrive: (payload) => request('/test-drives/', { method: 'POST', body: JSON.stringify(payload) }),
  inquiry: (payload) => request('/inquiries/', { method: 'POST', body: JSON.stringify(payload) }),

  auth: {
    register: (payload) => request('/auth/register/', { method: 'POST', body: toFormData(payload), skipAuth: true }),
    login: (email, password) => request('/auth/login/', { method: 'POST', body: JSON.stringify({ username: email, password }), skipAuth: true }),
    refresh: (refresh) => request('/auth/refresh/', { method: 'POST', body: JSON.stringify({ refresh }), skipAuth: true }),
    me: () => request('/auth/me/'),
    updateProfile: (payload) => request('/auth/me/', { method: 'PATCH', body: toFormData(payload) }),
    logout: (refresh) => request('/auth/logout/', { method: 'POST', body: JSON.stringify({ refresh }) }),
  },
};
export default api;
