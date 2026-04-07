import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Calendar, User, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { supabase, type BlogPost } from '@/lib/supabase'
import { format } from 'date-fns'

export function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPosts() {
      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('status', 'published')
          .order('created_at', { ascending: false })

        if (error) throw error
        if (data) setPosts(data)
      } catch (error) {
        console.error('Error fetching blog posts:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [])

  return (
    <>
      <Helmet>
        <title>Blog - ARCHSPACE</title>
        <meta
          name="description"
          content="Read our latest insights on architecture, interior design, and trends in Dhaka's design scene."
        />
      </Helmet>

      <section className="bg-muted/30 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Blog & Insights
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Explore our thoughts on architecture, design trends, and project stories from Dhaka and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {loading ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-96 animate-pulse rounded-lg bg-muted" />
              ))}
            </div>
          ) : posts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.slug}`}>
                    <Card className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
                      {post.cover_image && (
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={post.cover_image}
                            alt={post.title}
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                        </div>
                      )}
                      <CardContent className="p-6">
                        <div className="mb-3 flex items-center gap-4 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="size-3" />
                            <span>{format(new Date(post.created_at), 'MMM dd, yyyy')}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="size-3" />
                            <span>{post.author}</span>
                          </div>
                        </div>

                        <h3 className="mb-2 text-xl font-semibold line-clamp-2 group-hover:text-primary">
                          {post.title}
                        </h3>

                        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
                          {post.excerpt}
                        </p>

                        <div className="flex items-center gap-2 text-sm font-medium text-primary">
                          Read More
                          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-lg text-muted-foreground">
                No blog posts available at this time.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
