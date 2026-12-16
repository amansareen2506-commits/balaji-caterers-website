"use client";

import { Star, User } from "@/components/icons";
import { LiquidCard, CardContent } from "@/components/ui/liquid-glass-card";
import { Marquee } from "@/components/ui/marquee";

interface TestimonialItem {
  id: string;
  name: string;
  review: string;
  rating: number;
  photoUrl?: string | null;
  companyName?: string | null;
}

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialItem[] }) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="section border-t border-stone-200 dark:border-stone-800">
      <div className="wrap">
        <div className="max-w-2xl">
          <h2 className="h2">What our clients say</h2>
          <p className="lead mt-4">Feedback from hosts and families across Delhi NCR who trusted us with their celebrations.</p>
        </div>
      </div>

      <div className="mt-8">
        <Marquee pauseOnHover speed="slow" repeat={testimonials.length < 4 ? 6 : 3} aria-label="Client testimonials">
          {testimonials.map((t) => (
            <LiquidCard key={t.id} className="w-80">
              <CardContent className="flex h-full flex-col py-0">
                <div className="mb-4 flex items-center gap-3">
                  {t.photoUrl ? (
                    <img src={t.photoUrl} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover" />
                  ) : (
                    <User className="h-8 w-8 text-stone-400" />
                  )}
                  <div>
                    <h3 className="font-semibold leading-tight">{t.name}</h3>
                    {t.companyName && <p className="text-sm text-stone-500">{t.companyName}</p>}
                  </div>
                </div>
                <p className="mb-4 flex-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">&ldquo;{t.review}&rdquo;</p>
                <div className="flex gap-1" role="img" aria-label={`${t.rating} out of 5 stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < t.rating ? "text-amber-600" : "text-stone-300 dark:text-stone-700"}`} />
                  ))}
                </div>
              </CardContent>
            </LiquidCard>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
