import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { supabase, type BlogPost } from '@/lib/supabase'
import { format } from 'date-fns'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPost() {
      if (!slug) return

      try {
        const { data, error } = await supabase
          .from('blog_posts')
          .select('*')
          .eq('slug', slug)
          .eq('status', 'published')
          .single()

        if (error) throw error
        setPost(data)
      } catch (error) {
        console.error('Error fetching blog post:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [slug])

  if (loading) {
    return (
      <div className="mx-auto min-h-screen max-w-4xl px-6 py-24">
        <div className="animate-pulse space-y-8">
          <div className="h-96 rounded-lg bg-muted" />
          <div className="h-8 w-3/4 rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-full rounded bg-muted" />
        </div>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="mx-auto min-h-screen max-w-4xl px-6 py-24 text-center">
        <h1 className="mb-4 text-4xl font-bold">Post Not Found</h1>
        <p className="mb-8 text-muted-foreground">
          The blog post you're looking for doesn't exist or has been removed.
        </p>
        <Button asChild>
          <Link to="/blog">
            <ArrowLeft className="mr-2" />
            Back to Blog
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{post.title} - ARCHSPACE Blog</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <article className="mx-auto min-h-screen max-w-4xl px-6 py-16">
        <div className="mb-8">
          <Button variant="ghost" asChild>
            <Link to="/blog">
              <ArrowLeft className="mr-2" />
              Back to Blog
            </Link>
          </Button>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {post.cover_image && (
            <div className="mb-8 aspect-video overflow-hidden rounded-lg">
              <img
                src={post.cover_image}
                alt={post.title}
                className="size-full object-cover"
              />
            </div>
          )}

          <div className="mb-6 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="size-4" />
              <span>{format(new Date(post.created_at), 'MMMM dd, yyyy')}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="size-4" />
              <span>{post.author}</span>
            </div>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            {post.title}
          </h1>

          <p className="mb-8 text-xl text-muted-foreground">
            {post.excerpt}
          </p>

          <Separator className="my-8" />

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            {post.content.split('\n').map((paragraph, index) => (
              <p key={index} className="mb-4 leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          <Separator className="my-8" />

          <div className="flex items-center justify-between">
            <Button variant="outline" asChild>
              <Link to="/blog">
                <ArrowLeft className="mr-2" />
                Back to Blog
              </Link>
            </Button>

            <Button asChild>
              <Link to="/contact">Start Your Project</Link>
            </Button>
          </div>
        </motion.div>
      </article>
    </>
  )
}
