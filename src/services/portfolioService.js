import apiClient from './apiClient.js'

export const portfolioService = {
  getProjects: async (params = {}) => {
    const { data } = await apiClient.get('/projects', { params })
    return data
  },
  getProjectById: async (id) => {
    const { data } = await apiClient.get(`/projects/${id}`)
    return data
  },
  getBlogs: async (params = {}) => {
    const { data } = await apiClient.get('/blogs', { params })
    return data
  },
  getBlogBySlug: async (slug) => {
    const { data } = await apiClient.get(`/blogs/${slug}`)
    return data
  },
  getBlogCategories: async () => {
    const { data } = await apiClient.get('/blogs/categories')
    return data
  },
  getCertificates: async () => {
    const { data } = await apiClient.get('/certificates')
    return data
  },
  sendMessage: async (payload) => {
    const { data } = await apiClient.post('/messages', payload)
    return data
  },
  getDashboardStats: async () => {
    const { data } = await apiClient.get('/dashboard/stats')
    return data
  },
}
