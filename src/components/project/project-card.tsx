import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import type { Project } from '@/lib/supabase'

interface ProjectCardProps {
  project: Project
  index?: number
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/projects/${project.slug}`}>
        <Card className="group overflow-hidden border-0 bg-transparent shadow-none">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
            <img
              src={project.cover_image || '/placeholder-project.jpg'}
              alt={project.title}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              <div className="flex size-10 items-center justify-center rounded-full bg-white text-black">
                <ArrowRight className="size-5" />
              </div>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="secondary" className="text-xs">
                {project.category}
              </Badge>
              {project.location && (
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3" />
                  <span>{project.location}</span>
                </div>
              )}
            </div>
            <h3 className="mb-1 text-xl font-semibold tracking-tight transition-colors group-hover:text-primary">
              {project.title}
            </h3>
            <p className="line-clamp-2 text-sm text-muted-foreground">
              {project.description}
            </p>
            {(project.area || project.year) && (
              <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                {project.area && <span>{project.area}</span>}
                {project.year && <span>{project.year}</span>}
              </div>
            )}
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
