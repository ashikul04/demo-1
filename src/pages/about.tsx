import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Award, Users, Target, Heart } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for excellence in every project, ensuring the highest quality of design and execution.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We work closely with our clients, understanding their needs and bringing their vision to life.',
  },
  {
    icon: Heart,
    title: 'Passion',
    description: 'Our team is driven by a passion for creating beautiful, functional spaces that inspire.',
  },
  {
    icon: Award,
    title: 'Innovation',
    description: 'We embrace innovative design solutions and cutting-edge technologies to deliver exceptional results.',
  },
]

const team = [
  {
    name: 'Ahmed Rahman',
    role: 'Principal Architect',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
  },
  {
    name: 'Fatima Hassan',
    role: 'Interior Design Lead',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
  },
  {
    name: 'Kamal Hossain',
    role: 'Project Manager',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
  },
  {
    name: 'Nadia Islam',
    role: 'Senior Designer',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
  },
]

export function AboutPage() {
  return (
    <>
      <Helmet>
        <title>About Us - ARCHSPACE</title>
        <meta
          name="description"
          content="Learn about ARCHSPACE, our mission, values, and the talented team behind Dhaka's leading architecture and interior design firm."
        />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069"
            alt="Our Studio"
            className="size-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
        </div>

        <div className="relative mx-auto flex min-h-[50vh] max-w-7xl items-center px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              Crafting Timeless Spaces Since 2010
            </h1>
            <p className="text-lg text-gray-200 md:text-xl">
              We are a passionate team of architects and designers dedicated to creating exceptional spaces that blend form, function, and beauty.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
                Our Philosophy
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="leading-relaxed">
                  At ARCHSPACE, we believe that architecture is more than just buildings—it's about creating experiences, shaping communities, and improving lives. Our approach combines innovative design thinking with practical functionality to deliver spaces that stand the test of time.
                </p>
                <p className="leading-relaxed">
                  Since our founding in 2010, we've had the privilege of working on diverse projects across Dhaka and beyond. From intimate residential spaces to grand commercial developments, each project receives our undivided attention and expertise.
                </p>
                <p className="leading-relaxed">
                  We take pride in our collaborative approach, working hand-in-hand with our clients to understand their unique vision and bringing it to life with precision and creativity.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative h-[500px] overflow-hidden rounded-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2069"
                alt="Our Team at Work"
                className="size-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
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
              Our Core Values
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              The principles that guide our work and relationships
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full">
                    <CardContent className="p-6">
                      <div className="mb-4 inline-flex size-12 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="size-6 text-primary" />
                      </div>
                      <h3 className="mb-2 text-xl font-semibold">{value.title}</h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section id="team" className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Meet Our Team
            </h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Talented professionals dedicated to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="overflow-hidden transition-shadow hover:shadow-lg">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="size-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="mb-1 text-lg font-semibold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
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
