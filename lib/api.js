// const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';

// const getHeaders = (token) => ({
//   'Content-Type': 'application/json',
//   ...(token && { Authorization: `Bearer ${token}` }),
// });

// export const fetchUsers = async (token) => {
//   const response = await fetch(`${API_BASE_URL}/users`, {
//     headers: getHeaders(token),
//   });
//   if (!response.ok) throw new Error('Failed to fetch users');
//   return response.json();
// };

// export const fetchProjects = async (token) => {
//   const response = await fetch(`${API_BASE_URL}/projects`, {
//     headers: getHeaders(token),
//   });
//   if (!response.ok) throw new Error('Failed to fetch projects');
//   return response.json();
// };

// export const fetchTeams = async (token) => {
//   const response = await fetch(`${API_BASE_URL}/teams`, {
//     headers: getHeaders(token),
//   });
//   if (!response.ok) throw new Error('Failed to fetch teams');
//   return response.json();
// };

// export const fetchDailyUpdates = async (token) => {
//   const response = await fetch(`${API_BASE_URL}/daily-updates`, {
//     headers: getHeaders(token),
//   });
//   if (!response.ok) throw new Error('Failed to fetch daily updates');
//   return response.json();
// };

// export const createProject = async (token, projectData) => {
//   const response = await fetch(`${API_BASE_URL}/projects`, {
//     method: 'POST',
//     headers: getHeaders(token),
//     body: JSON.stringify(projectData),
//   });
//   if (!response.ok) throw new Error('Failed to create project');
//   return response.json();
// };

// export const updateProject = async (token, projectId, projectData) => {
//   const response = await fetch(`${API_BASE_URL}/projects`, {
//     method: 'PUT',
//     headers: getHeaders(token),
//     body: JSON.stringify({ projectId, ...projectData }),
//   });
//   if (!response.ok) throw new Error('Failed to update project');
//   return response.json();
// };

// export const deleteProject = async (token, projectId) => {
//   const response = await fetch(`${API_BASE_URL}/projects`, {
//     method: 'DELETE',
//     headers: getHeaders(token),
//     body: JSON.stringify({ projectId }),
//   });
//   if (!response.ok) throw new Error('Failed to delete project');
//   return response.json();
// };

// export const createUser = async (token, userData) => {
//   const response = await fetch(`${API_BASE_URL}/users`, {
//     method: 'POST',
//     headers: getHeaders(token),
//     body: JSON.stringify(userData),
//   });
//   if (!response.ok) throw new Error('Failed to create user');
//   return response.json();
// };

// export const updateUser = async (token, userId, userData) => {
//   const response = await fetch(`${API_BASE_URL}/users`, {
//     method: 'PUT',
//     headers: getHeaders(token),
//     body: JSON.stringify({ userId, ...userData }),
//   });
//   if (!response.ok) throw new Error('Failed to update user');
//   return response.json();
// };

// export const deleteUser = async (token, userId) => {
//   const response = await fetch(`${API_BASE_URL}/users`, {
//     method: 'DELETE',
//     headers: getHeaders(token),
//     body: JSON.stringify({ userId }),
//   });
//   if (!response.ok) throw new Error('Failed to delete user');
//   return response.json();
// };

// export const createDailyUpdate = async (token, updateData) => {
//   const response = await fetch(`${API_BASE_URL}/daily-updates`, {
//     method: 'POST',
//     headers: getHeaders(token),
//     body: JSON.stringify(updateData),
//   });
//   if (!response.ok) throw new Error('Failed to create daily update');
//   return response.json();
// };











const API_BASE = '/api';

// Helper function for API calls
async function apiCall(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }

  return response.json();
}

// User APIs
export const fetchUsers = async (token) => {
  return apiCall('/users');
};

export const createUser = async (token, userData) => {
  return apiCall('/users', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

export const updateUser = async (token, userId, userData) => {
  return apiCall(`/users/${userId}`, {
    method: 'PUT',
    body: JSON.stringify(userData),
  });
};

export const deleteUser = async (token, userId) => {
  return apiCall(`/users/${userId}`, {
    method: 'DELETE',
  });
};

// Project APIs
export const fetchProjects = async (token) => {
  return apiCall('/projects');
};

export const createProject = async (token, projectData) => {
  return apiCall('/projects', {
    method: 'POST',
    body: JSON.stringify(projectData),
  });
};

export const updateProject = async (token, projectId, projectData) => {
  return apiCall(`/projects`, {
    method: 'PUT',
    body: JSON.stringify(projectData), // projectData should include _id
  });
};

export const deleteProject = async (token, projectId) => {
  return apiCall(`/projects`, {
    method: 'DELETE',
    body: JSON.stringify({ _id: projectId }),
  });
};

// Team APIs
export const fetchTeams = async (token) => {
  return apiCall('/teams');
};

export const createTeam = async (token, teamData) => {
  return apiCall('/teams', {
    method: 'POST',
    body: JSON.stringify(teamData),
  });
};

export const updateTeam = async (token, teamId, teamData) => {
  return apiCall(`/teams/${teamId}`, {
    method: 'PUT',
    body: JSON.stringify(teamData),
  });
};

export const deleteTeam = async (token, teamId) => {
  return apiCall(`/teams/${teamId}`, {
    method: 'DELETE',
  });
};

// Daily Update APIs
export const fetchDailyUpdates = async (token) => {
  return apiCall('/daily-updates');
};

export const createDailyUpdate = async (token, updateData) => {
  return apiCall('/daily-updates', {
    method: 'POST',
    body: JSON.stringify(updateData),
  });
};