import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Contact API
export const contactAPI = {
  submit: async (data) => {
    try {
      const response = await axios.post(`${API}/contact`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  getAll: async () => {
    try {
      const response = await axios.get(`${API}/contact`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

// Projects API
export const projectsAPI = {
  getAll: async (params = {}) => {
    try {
      const response = await axios.get(`${API}/projects`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  getById: async (id) => {
    try {
      const response = await axios.get(`${API}/projects/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

// Achievements API
export const achievementsAPI = {
  getAll: async (params = {}) => {
    try {
      const response = await axios.get(`${API}/achievements`, { params });
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
  getById: async (id) => {
    try {
      const response = await axios.get(`${API}/achievements/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  }
};

export default {
  contact: contactAPI,
  projects: projectsAPI,
  achievements: achievementsAPI
};
