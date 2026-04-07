import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, MapPin, Maximize2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from '@/components/ui/dialog'
import { supabase, type Project } from '@/lib/supabase'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchProject() {
      if (!slug) return

      try {
        const { data, error } = await supabase
          .from('projects')
          .select('*')
          .eq('slug', slug)
          .eq('status', 'published')
          .single()

        if (error) throw error
        setProject(data)
      } catch (error) {
        console.error('Error fetching project:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProject()
  }, [slug])

  if (loading) {
    return (
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-24">
        <div className="animate-pulse space-y-8">
          <div className="h-96 rounded-lg bg-muted" />
          <div className="h-8 w-3/4 rounded bg-muted" />
          <div className="h-4 w-1/2 rounded bg-muted" />
        </div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-24 text-center">
        <h1 className="mb-4 text-4xl font-bold">Project Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The project you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link to="/projects">
            <ArrowLeft className="mr-2" />
            Back to Projects
          </Link>
        </Button>
      </div>
    )
  }

  const allImages = [
    project.cover_image,
    ...(Array.isArray(project.images) ? project.images : []),
  ].filter(Boolean)

  return (
    <>
      <Helmet>
        <title>{project.title} - ARCHSPACE</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <div className="min-h-screen">
        {/* Hero Image */}
        <div className="relative h-[60vh] overflow-hidden">
          <img
            src={project.cover_image || '/placeholder-project.jpg'}
            alt={project.title}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

          {/* Back Button */}
          <div className="absolute top-6 left-6">
            <Button variant="secondary" asChild>
              <Link to="/projects">
                <ArrowLeft className="mr-2" />
                Back to Projects
              </Link>
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-6 flex items-center gap-3">
              <Badge variant="secondary" className="text-sm">
                {project.category}
              </Badge>
              {project.location && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="size-4" />
                  <span>{project.location}</span>
                </div>
              )}
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              {project.title}
            </h1>

            {/* Project Info */}
            <div className="mb-12 flex flex-wrap gap-8 text-sm">
              {project.area && (
                <div>
                  <p className="mb-1 font-semibold">Area</p>
                  <p className="text-muted-foreground">{project.area}</p>
                </div>
              )}
              {project.year && (
                <div>
                  <p className="mb-1 font-semibold">Year</p>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Calendar className="size-4" />
                    <span>{project.year}</span>
                  </div>
                </div>
              )}
              {project.location && (
                <div>
                  <p className="mb-1 font-semibold">Location</p>
                  <p className="text-muted-foreground">{project.location}</p>
                </div>
              )}
            </div>

            <Separator className="my-12" />

            {/* Description */}
            <div className="mb-16 max-w-3xl">
              <h2 className="mb-4 text-2xl font-semibold">About This Project</h2>
              <p className="leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            {/* Image Gallery */}
            {allImages.length > 1 && (
              <div>
                <h2 className="mb-6 text-2xl font-semibold">Project Gallery</h2>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {allImages.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <Dialog>
                        <DialogTrigger asChild>
                          <button className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg">
                            <img
                              src={image as string}
                              alt={`${project.title} - Image ${index + 1}`}
                              className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                              <Maximize2 className="size-8 text-white" />
                            </div>
                          </button>
                        </DialogTrigger>
                        <DialogContent className="max-w-7xl">
                          <img
                            src={image as string}
                            alt={`${project.title} - Image ${index + 1}`}
                            className="size-full rounded-lg object-contain"
                          />
                        </DialogContent>
                      </Dialog>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="mt-16 rounded-lg bg-muted/30 p-8 text-center">
              <h3 className="mb-2 text-2xl font-semibold">
                Interested in a similar project?
              </h3>
              <p className="mb-6 text-muted-foreground">
                Get in touch with us to discuss your vision
              </p>
              <Button size="lg" asChild>
                <Link to="/contact">Start Your Project</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  )
}
