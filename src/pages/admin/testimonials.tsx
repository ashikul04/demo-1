import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AdminTestimonials() {
  return (
    <>
      <Helmet>
        <title>Manage Testimonials - ARCHSPACE Admin</title>
      </Helmet>

      <div className="min-h-screen bg-muted/30">
        <header className="border-b bg-background">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" asChild>
                <Link to="/admin">
                  <ArrowLeft />
                </Link>
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Manage Testimonials</h1>
                <p className="text-sm text-muted-foreground">Add and manage client testimonials</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Testimonial Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Testimonial management interface would go here. Features include:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted-foreground">
                <li>View all testimonials</li>
                <li>Add new testimonials</li>
                <li>Edit existing testimonials</li>
                <li>Delete testimonials</li>
                <li>Toggle featured status</li>
                <li>Link testimonials to projects</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
