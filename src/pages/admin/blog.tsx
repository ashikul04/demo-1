import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AdminBlog() {
  return (
    <>
      <Helmet>
        <title>Manage Blog - ARCHSPACE Admin</title>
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
                <h1 className="text-2xl font-bold">Manage Blog Posts</h1>
                <p className="text-sm text-muted-foreground">Create and manage blog content</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Blog Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Blog management interface would go here. Features include:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted-foreground">
                <li>View all blog posts</li>
                <li>Create new blog posts with rich text editor</li>
                <li>Edit existing posts</li>
                <li>Delete posts</li>
                <li>Publish/unpublish posts</li>
                <li>Upload cover images</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
