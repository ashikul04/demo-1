import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AdminProjects() {
  return (
    <>
      <Helmet>
        <title>Manage Projects - ARCHSPACE Admin</title>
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
                <h1 className="text-2xl font-bold">Manage Projects</h1>
                <p className="text-sm text-muted-foreground">Add, edit, and manage your portfolio</p>
              </div>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-7xl px-6 py-12">
          <Card>
            <CardHeader>
              <CardTitle>Project Management</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Project management interface would go here. Features include:
              </p>
              <ul className="mt-4 list-inside list-disc space-y-2 text-sm text-muted-foreground">
                <li>View all projects in a data table</li>
                <li>Add new projects with image uploads</li>
                <li>Edit existing projects</li>
                <li>Delete projects</li>
                <li>Toggle featured status</li>
                <li>Publish/unpublish projects</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
