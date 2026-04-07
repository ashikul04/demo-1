import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { LayoutDashboard, FileText, MessageSquare, Image, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { supabase } from '@/lib/supabase'
import { toast } from 'sonner'

export function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    projects: 0,
    blogPosts: 0,
    testimonials: 0,
    contacts: 0,
  })

  useEffect(() => {
    checkAuth()
    fetchStats()
  }, [])

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      navigate('/admin/login')
    }
  }

  const fetchStats = async () => {
    try {
      const [projects, posts, testimonials, contacts] = await Promise.all([
        supabase.from('projects').select('id', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
        supabase.from('testimonials').select('id', { count: 'exact', head: true }),
        supabase.from('contact_submissions').select('id', { count: 'exact', head: true }),
      ])

      setStats({
        projects: projects.count || 0,
        blogPosts: posts.count || 0,
        testimonials: testimonials.count || 0,
        contacts: contacts.count || 0,
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Logged out successfully')
    navigate('/admin/login')
  }

  const menuItems = [
    { title: 'Projects', icon: LayoutDashboard, href: '/admin/projects', count: stats.projects },
    { title: 'Blog Posts', icon: FileText, href: '/admin/blog', count: stats.blogPosts },
    { title: 'Testimonials', icon: MessageSquare, href: '/admin/testimonials', count: stats.testimonials },
    { title: 'Contact Submissions', icon: Image, href: '#', count: stats.contacts },
  ]

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - ARCHSPACE</title>
      </Helmet>

      <div className="min-h-screen bg-muted/30">
        <header className="border-b bg-background">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <h1 className="text-2xl font-bold">ARCHSPACE Admin</h1>
              <p className="text-sm text-muted-foreground">Manage your website content</p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 size-4" />
              Logout
            </Button>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Dashboard</h2>
            <p className="text-muted-foreground">Welcome back! Here's your website overview.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <Link key={item.title} to={item.href}>
                  <Card className="transition-shadow hover:shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">
                        {item.title}
                      </CardTitle>
                      <Icon className="size-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{item.count}</div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>

          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-3">
                  <Button asChild>
                    <Link to="/admin/projects">Manage Projects</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/admin/blog">Manage Blog</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/admin/testimonials">Manage Testimonials</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}
