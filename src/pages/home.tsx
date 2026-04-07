import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, Hop as HomeIcon, TreePalm as Palmtree, Sparkles } from 'lucide-react'
import { Hero } from '@/components/hero'
import { ProjectCard } from '@/components/project/project-card'
import { TestimonialCard } from '@/components/testimonial-card'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { supabase, type Project, type Testimonial } from '@/lib/supabase'
import Autoplay from 'embla-carousel-autoplay'

const services = [
  {
    icon: Building2,
    title: 'Architecture',
    description: 'Innovative architectural designs that blend functionality with aesthetic excellence.',
  },
  {
    icon: HomeIcon,
    title: 'Interior Design',
    description: 'Transform your spaces with our expert interior design solutions.',
  },
  {
    icon: Palmtree,
    title: 'Landscape',
    description: 'Create beautiful outdoor environments that complement your buildings.',
  },
  {
    icon: Sparkles,
    title: 'Consultation',
    description: 'Expert guidance for all your architectural and design needs.',
  },
]

export function HomePage() {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([])
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [projectsRes, testimonialsRes] = await Promise.all([
          supabase
            .from('projects')
            .select('*')
            .eq('status', 'published')
            .eq('featured', true)
            .order('created_at', { ascending: false })
            .limit(6),
          supabase
            .from('testimonials')
            .select('*')
            .eq('featured', true)
            .order('created_at', { ascending: false })
            .limit(10),
        ])

        if (projectsRes.data) setFeaturedProjects(projectsRes.data)
        if (testimonialsRes.data) setTestimonials(testimonialsRes.data)
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <>
      <Helmet>
        <title>ARCHSPACE - Architecture & Interior Design in Dhaka</title>
        <meta
          name="description"
          content="Leading architecture and interior design firm in Dhaka, Bangladesh. Creating exceptional spaces that inspire."
        />
      </Helmet>

      {/* Hero Section */}
      <Hero
        title="Designing Spaces That Inspire"
        subtitle="Architecture & Interior Design"
        description="We transform visions into reality through innovative design, meticulous planning, and exceptional craftsmanship."
        image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070"
        fullscreen
        primaryAction={{
          label: 'View Our Work',
          href: '/projects',
        }}
        secondaryAction={{
          label: 'Watch Showreel',
          href: '#',
        }}
      />

      {/* Featured Projects */}
      <section className="py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20"
          >
            <h2 className="mb-6">
              Featured Projects
            </h2>
            <p className="max-w-3xl text-xl text-muted-foreground">
              Explore our portfolio of exceptional architectural and interior design projects across Dhaka.
            </p>
          </motion.div>

          {loading ? (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-96 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : (
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          )}

          <div className="mt-20 text-center">
            <Button size="lg" asChild>
              <Link to="/projects">
                View All Projects
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="bg-muted/30 py-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-20 text-center"
          >
            <h2 className="mb-6">
              Our Services
            </h2>
            <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
              From concept to completion, we offer comprehensive design services tailored to your needs.
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-8">
                      <div className="mb-6 inline-flex size-14 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="size-7 text-primary" />
                      </div>
                      <h3 className="mb-3">{service.title}</h3>
                      <p className="text-base text-muted-foreground leading-relaxed">
                        {service.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>

          <div className="mt-20 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link to="/services">
                Learn More About Our Services
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-40">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-20 text-center"
            >
              <h2 className="mb-6">
                Client Testimonials
              </h2>
              <p className="mx-auto max-w-3xl text-xl text-muted-foreground">
                Hear what our clients say about working with us.
              </p>
            </motion.div>

            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 5000,
                }),
              ]}
              className="mx-auto max-w-5xl"
            >
              <CarouselContent>
                {testimonials.map((testimonial) => (
                  <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/3">
                    <TestimonialCard testimonial={testimonial} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-primary py-40 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="mb-6 text-primary-foreground">
              Ready to Start Your Project?
            </h2>
            <p className="mx-auto mb-12 max-w-3xl text-xl text-primary-foreground/90">
              Let's work together to create something extraordinary. Book a consultation with our team today.
            </p>
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Book a Consultation
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  )
}
