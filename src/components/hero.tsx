import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeroProps {
  title: string
  subtitle?: string
  description?: string
  image?: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    href: string
  }
  fullscreen?: boolean
}

export function Hero({
  title,
  subtitle,
  description,
  image,
  primaryAction,
  secondaryAction,
  fullscreen = false,
}: HeroProps) {
  return (
    <section
      className={`relative flex items-center ${fullscreen ? 'min-h-screen' : 'min-h-[70vh]'} overflow-hidden`}
    >
      {/* Background Image */}
      {image && (
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={title}
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-32 lg:px-8">
        <div className="max-w-4xl">
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8 text-xs font-semibold uppercase tracking-widest text-gray-300"
            >
              {subtitle}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-8 text-white"
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-12 max-w-2xl text-xl leading-relaxed text-gray-200"
            >
              {description}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-6"
          >
            {primaryAction && (
              <Button size="lg" asChild>
                <Link to={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowRight className="ml-2" />
                </Link>
              </Button>
            )}

            {secondaryAction && (
              <Button size="lg" variant="outline" asChild className="bg-white/10 backdrop-blur-sm hover:bg-white/20">
                <Link to={secondaryAction.href}>
                  <Play className="mr-2 size-4" />
                  {secondaryAction.label}
                </Link>
              </Button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
