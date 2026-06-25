import apiClient from './apiClient.js'

export const authService = {
  login: async (credentials) => {
    const { data } = await apiClient.post('/auth/login', credentials)
    return data
  },
  me: async () => {
    const { data } = await apiClient.get('/auth/me')
    return data
  },
}
