import axios from 'axios';

const api = axios.create({
  baseURL: '/api', // ensure trailing no slash or match it
});

export default api;
