import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
})

const apiOrigin = (() => {
  try {
    return new URL(import.meta.env.VITE_API_URL || 'http://localhost:5000/api').origin
  } catch {
    return 'http://localhost:5000'
  }
})()

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('dpb-token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const flatten = (response) => response.data

export const authLogin = (payload) => api.post('/auth/login', payload).then(flatten)
export const authRegister = (payload) => api.post('/auth/register', payload).then(flatten)
export const authMe = () => api.get('/auth/me').then(flatten)

export const fetchProjects = (params = {}) => api.get('/projects', { params }).then(flatten)
export const fetchProject = (id) => api.get(`/projects/${id}`).then(flatten)
export const createProject = (payload) => api.post('/projects', payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const updateProject = (id, payload) => api.put(`/projects/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const deleteProject = (id) => api.delete(`/projects/${id}`).then(flatten)

export const fetchBlogs = (params = {}) => api.get('/blogs', { params }).then(flatten)
export const fetchBlogBySlug = (slug) => api.get(`/blogs/${slug}`).then(flatten)
export const fetchBlogCategories = () => api.get('/blogs/categories').then(flatten)
export const createBlog = (payload) => api.post('/blogs', payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const updateBlog = (id, payload) => api.put(`/blogs/admin/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const deleteBlog = (id) => api.delete(`/blogs/admin/${id}`).then(flatten)

export const fetchCertificates = () => api.get('/certificates').then(flatten)
export const createCertificate = (payload) => api.post('/certificates', payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const updateCertificate = (id, payload) => api.put(`/certificates/${id}`, payload, { headers: { 'Content-Type': 'multipart/form-data' } }).then(flatten)
export const deleteCertificate = (id) => api.delete(`/certificates/${id}`).then(flatten)

export const sendMessage = (payload) => api.post('/messages', payload).then(flatten)
export const fetchMessages = () => api.get('/messages').then(flatten)
export const updateMessage = (id, payload) => api.put(`/messages/${id}`, payload).then(flatten)
export const deleteMessage = (id) => api.delete(`/messages/${id}`).then(flatten)

export const fetchDashboardStats = () => api.get('/dashboard/stats').then(flatten)

export const resolveMediaUrl = (url) => {
  if (!url) return ''
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url
  }

  if (url.startsWith('/uploads/')) {
    return `${apiOrigin}${url}`
  }

  return url
}

export default api