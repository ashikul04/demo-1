import { Star } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Testimonial } from '@/lib/supabase'

interface TestimonialCardProps {
  testimonial: Testimonial
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <Card className="h-full">
      <CardContent className="p-6">
        {testimonial.rating && (
          <div className="mb-4 flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`size-4 ${
                  i < testimonial.rating!
                    ? 'fill-primary text-primary'
                    : 'fill-muted text-muted'
                }`}
              />
            ))}
          </div>
        )}

        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
          {testimonial.content}
        </p>

        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarImage src={testimonial.avatar || undefined} />
            <AvatarFallback>
              {testimonial.client_name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="text-sm font-semibold">{testimonial.client_name}</p>
            {testimonial.client_role && (
              <p className="text-xs text-muted-foreground">
                {testimonial.client_role}
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
