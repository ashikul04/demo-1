import { useEffect, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ProjectCard } from '@/components/project/project-card'
import { Button } from '@/components/ui/button'
import { supabase, type Project } from '@/lib/supabase'
import { cn } from '@/lib/utils'

const categories = ['All', 'Residential', 'Commercial', 'Interior', 'Landscape']

export function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProjects() {
      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('status', 'published')
          .order('created_at', { ascending: false })

        if (error) throw error
        if (data) {
          setProjects(data)
          setFilteredProjects(data)
        }
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProjects(projects)
    } else {
      setFilteredProjects(
        projects.filter((project) => project.category === activeCategory)
      )
    }
  }, [activeCategory, projects])

  return (
    <>
      <Helmet>
        <title>Our Projects - ARCHSPACE</title>
        <meta
          name="description"
          content="Explore our portfolio of exceptional architectural and interior design projects in Dhaka, Bangladesh."
        />
      </Helmet>

      {/* Page Header */}
      <section className="border-b bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Our Projects
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Discover our diverse portfolio of architectural masterpieces and interior design projects across residential, commercial, and landscape categories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="border-b bg-background py-6">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? 'default' : 'outline'}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'transition-all',
                  activeCategory === category && 'shadow-lg'
                )}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="mt-4 text-sm text-muted-foreground">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 && 's'}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-96 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : filteredProjects.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-lg text-muted-foreground">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
