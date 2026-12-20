import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '../../data/testimonials'
import { Container } from '../common/Container'
import { SectionHeading } from '../common/SectionHeading'

export function Testimonials() {
  const [active, setActive] = useState(0)

  const move = (direction: number) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length)
  }

  const testimonial = testimonials[active]

  return (
    <section className="testimonials section" aria-label="Development sample testimonials">
      <Container>
        <SectionHeading eyebrow="USER FEEDBACK" title="A Clearer Daily Nutrition Experience" align="center" />
        <div className="testimonial-carousel">
          <button type="button" className="carousel-button" onClick={() => move(-1)} aria-label="Previous testimonial">
            <ChevronLeft size={20} />
          </button>
          <article className="testimonial-card" aria-live="polite">
            {testimonial.isSample && <span className="testimonial-card__sample">Development sample</span>}
            <div className="testimonial-card__rating" aria-label={`${testimonial.rating} out of 5 stars`}>
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} size={17} fill={index < testimonial.rating ? 'currentColor' : 'none'} />
              ))}
            </div>
            <blockquote>“{testimonial.review}”</blockquote>
            <div className="testimonial-card__person">
              <span>{testimonial.name.charAt(0)}</span>
              <div><strong>{testimonial.name}</strong><small>{testimonial.role}</small></div>
            </div>
          </article>
          <button type="button" className="carousel-button" onClick={() => move(1)} aria-label="Next testimonial">
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="carousel-dots" aria-label="Choose testimonial">
          {testimonials.map((item, index) => (
            <button
              type="button"
              key={`${item.name}-${index}`}
              className={index === active ? 'carousel-dot carousel-dot--active' : 'carousel-dot'}
              onClick={() => setActive(index)}
              aria-label={`Show testimonial ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
