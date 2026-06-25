import axios from 'axios'

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

apiClient.interceptors.request.use((config) => {
  const stored = localStorage.getItem('dpb-user')
  const token = stored ? JSON.parse(stored)?.token : null
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default apiClient
