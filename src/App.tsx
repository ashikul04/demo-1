import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import { Toaster } from '@/components/ui/sonner'
import { ThemeProvider } from '@/components/theme-provider'

// Layout
import { Layout } from '@/components/layout/layout'

// Pages
import { HomePage } from '@/pages/home'
import { ProjectsPage } from '@/pages/projects'
import { ProjectDetailPage } from '@/pages/project-detail'
import { AboutPage } from '@/pages/about'
import { ServicesPage } from '@/pages/services'
import { BlogPage } from '@/pages/blog'
import { BlogPostPage } from '@/pages/blog-post'
import { ContactPage } from '@/pages/contact'
import { AdminDashboard } from '@/pages/admin/dashboard'
import { AdminLogin } from '@/pages/admin/login'
import { AdminProjects } from '@/pages/admin/projects'
import { AdminBlog } from '@/pages/admin/blog'
import { AdminTestimonials } from '@/pages/admin/testimonials'

export function App() {
  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="light" storageKey="arch-theme">
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/projects" element={<AdminProjects />} />
            <Route path="/admin/blog" element={<AdminBlog />} />
            <Route path="/admin/testimonials" element={<AdminTestimonials />} />
          </Routes>
          <Toaster />
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  )
}

export default App
