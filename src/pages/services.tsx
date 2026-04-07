import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Building2, Hop as Home, TreePalm as Palmtree, CircleCheck as CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

const services = [
  {
    id: 'architecture',
    icon: Building2,
    title: 'Architecture',
    description: 'From concept to completion, our architectural services encompass residential, commercial, and institutional projects.',
    features: [
      'Conceptual Design',
      'Detailed Drawings',
      'Construction Documentation',
      'Site Supervision',
      'Regulatory Approvals',
    ],
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070',
  },
  {
    id: 'interior',
    icon: Home,
    title: 'Interior Design',
    description: 'Transform your interiors with our expert design solutions that blend aesthetics with functionality.',
    features: [
      'Space Planning',
      'Material Selection',
      'Custom Furniture Design',
      '3D Visualization',
      'Project Management',
    ],
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2074',
  },
  {
    id: 'landscape',
    icon: Palmtree,
    title: 'Landscape Design',
    description: 'Create stunning outdoor environments that complement your architecture and enhance your property.',
    features: [
      'Garden Design',
      'Hardscape Planning',
      'Plant Selection',
      'Irrigation Systems',
      'Outdoor Lighting',
    ],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=2071',
  },
]

const process = [
  { title: 'Consultation', description: 'We meet to understand your vision, requirements, and budget.' },
  { title: 'Concept Design', description: 'Initial design concepts and mood boards are developed.' },
  { title: 'Development', description: 'Detailed design development with 3D visualizations.' },
  { title: 'Documentation', description: 'Complete technical drawings and specifications.' },
  { title: 'Execution', description: 'Project management and site supervision throughout construction.' },
  { title: 'Handover', description: 'Final inspection and project completion.' },
]

export function ServicesPage() {
  return (
    <>
      <Helmet>
        <title>Our Services - ARCHSPACE</title>
        <meta
          name="description"
          content="Explore our comprehensive architecture, interior design, and landscape services in Dhaka, Bangladesh."
        />
      </Helmet>

      {/* Hero */}
      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Our Services
            </h1>
            <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
              Comprehensive design solutions from concept to completion
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`grid gap-12 lg:grid-cols-2 lg:gap-16 ${!isEven && 'lg:[&>*:first-child]:order-2'}`}
                >
                  <div className="flex flex-col justify-center">
                    <div className="mb-4 inline-flex w-fit size-14 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="size-8 text-primary" />
                    </div>

                    <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                      {service.title}
                    </h2>

                    <p className="mb-6 text-lg text-muted-foreground">
                      {service.description}
                    </p>

                    <ul className="mb-8 space-y-3">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <CheckCircle2 className="size-5 shrink-0 text-primary" />
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button size="lg" asChild className="w-fit">
                      <Link to="/contact">Get Started</Link>
                    </Button>
                  </div>

                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="size-full object-cover"
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-muted/30 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Our Process
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              A structured approach to bring your vision to life
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {process.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-primary text-lg font-bold text-primary-foreground">
                      {index + 1}
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
