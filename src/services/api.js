import axios from 'axios';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';

const api = axios.create({
  baseURL: TMDB_BASE_URL,
});

const readStoredApiKey = () => {
  try {
    return localStorage.getItem('cineverse_tmdb_key') || '';
  } catch {
    return '';
  }
};

export const getApiKey = () => {
  const envKey = import.meta.env.VITE_TMDB_API_KEY || '';
  return String(envKey || readStoredApiKey()).trim();
};

export const setApiKey = (key) => {
  const trimmed = String(key || '').trim();
  try {
    if (trimmed) {
      localStorage.setItem('cineverse_tmdb_key', trimmed);
    } else {
      localStorage.removeItem('cineverse_tmdb_key');
    }
  } catch (e) {
    console.error('Failed to save API key to localStorage:', e);
  }
};

export const hasValidApiKey = () => {
  return getApiKey().length > 0;
};

api.interceptors.request.use((config) => {
  const apiKey = getApiKey();

  if (apiKey) {
    if (apiKey.length > 50) {
      config.headers.Authorization = `Bearer ${apiKey}`;
    } else {
      config.params = {
        ...config.params,
        api_key: apiKey,
      };
    }
  }

  return config;
});

export const fetchTrendingMovies = async () => {
  const response = await api.get('/trending/movie/day');
  return response.data.results;
};

export const fetchPopularMovies = async () => {
  const response = await api.get('/movie/popular');
  return response.data.results;
};

export const fetchTopRatedMovies = async () => {
  const response = await api.get('/movie/top_rated');
  return response.data.results;
};

export const fetchUpcomingMovies = async () => {
  const response = await api.get('/movie/upcoming');
  return response.data.results;
};

export const searchMovies = async (query) => {
  const response = await api.get('/search/movie', {
    params: { query },
  });

  return response.data.results;
};

export const fetchMovieDetails = async (movieId) => {
  const response = await api.get(`/movie/${movieId}`);
  return response.data;
};

export const fetchMovieCredits = async (movieId) => {
  const response = await api.get(`/movie/${movieId}/credits`);
  return response.data;
};

export const fetchMovieVideos = async (movieId) => {
  const response = await api.get(`/movie/${movieId}/videos`);
  return response.data;
};

export const fetchMovieRecommendations = async (movieId) => {
  const response = await api.get(`/movie/${movieId}/recommendations`);
  return response.data.results;
};

export const getImageUrl = (path, size = 'w500') => {
  if (!path) return '';
  return `https://image.tmdb.org/t/p/${size}${path}`;
};