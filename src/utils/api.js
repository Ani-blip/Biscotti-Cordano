// Archivo de utilidades para hacer peticiones autenticadas al backend

const API_BASE_URL = "http://localhost:8080/api/v1";

/**
 * Obtiene el token almacenado en localStorage
 */
export const getToken = () => {
  return localStorage.getItem("token");
};

/**
 * Obtiene el usuario almacenado en localStorage
 */
export const getUser = () => {
  const userStr = localStorage.getItem("user");
  return userStr ? JSON.parse(userStr) : null;
};

/**
 * Verifica si el usuario está autenticado
 */
export const isAuthenticated = () => {
  return !!getToken();
};

/**
 * Cierra sesión eliminando token y usuario
 */
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};

/**
 * Hace una petición autenticada al backend
 * @param {string} endpoint - Endpoint de la API (ejemplo: '/admin/users')
 * @param {object} options - Opciones de fetch (method, body, etc.)
 */
export const apiRequest = async (endpoint, options = {}) => {
  const token = getToken();
  
  const defaultHeaders = {
    "Content-Type": "application/json",
  };

  if (token) {
    defaultHeaders["Authorization"] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    // Si el token expiró o es inválido (401), cerrar sesión
    if (response.status === 401) {
      logout();
      return null;
    }

    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || "Error en la petición");
    }

    return data;
  } catch (error) {
    console.error("Error en apiRequest:", error);
    throw error;
  }
};

/**
 * Métodos específicos para diferentes tipos de peticiones
 */
export const api = {
  get: (endpoint) => apiRequest(endpoint, { method: "GET" }),
  
  post: (endpoint, body) => apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify(body),
  }),
  
  put: (endpoint, body) => apiRequest(endpoint, {
    method: "PUT",
    body: JSON.stringify(body),
  }),
  
  delete: (endpoint) => apiRequest(endpoint, { method: "DELETE" }),
};

/**
 * Valida el token actual con el backend
 */
export const validateToken = async () => {
  try {
    const response = await apiRequest("/auth/validate", { method: "POST" });
    return response && response.valid;
  } catch (error) {
    return false;
  }
};

/**
 * Obtiene un usuario por ID (para admins)
 */
export const getUserById = async (userId) => {
  try {
    return await api.get(`/auth/user/${userId}`);
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    return null;
  }
};

