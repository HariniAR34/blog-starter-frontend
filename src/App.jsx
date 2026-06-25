import { Navigate, Route, Routes } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'
import { PublicLayout, AdminLayout } from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import HomePage from './pages/HomePage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import SkillsPage from './pages/SkillsPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import BlogListPage from './pages/BlogListPage.jsx'
import BlogDetailPage from './pages/BlogDetailPage.jsx'
import CertificatesPage from './pages/CertificatesPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import DashboardPage from './pages/admin/DashboardPage.jsx'
import BlogManagerPage from './pages/admin/BlogManagerPage.jsx'
import ProjectManagerPage from './pages/admin/ProjectManagerPage.jsx'
import CertificateManagerPage from './pages/admin/CertificateManagerPage.jsx'
import MessageManagerPage from './pages/admin/MessageManagerPage.jsx'

const App = () => (
  <AuthProvider>
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/blog" element={<BlogListPage />} />
        <Route path="/blog/:slug" element={<BlogDetailPage />} />
        <Route path="/certificates" element={<CertificatesPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="blogs" element={<BlogManagerPage />} />
        <Route path="projects" element={<ProjectManagerPage />} />
        <Route path="certificates" element={<CertificateManagerPage />} />
        <Route path="messages" element={<MessageManagerPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Toaster position="top-right" toastOptions={{ duration: 3000 }} />
  </AuthProvider>
)

export default App