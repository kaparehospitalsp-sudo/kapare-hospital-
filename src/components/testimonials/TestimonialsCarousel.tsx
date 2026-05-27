import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { Button } from "@/components/ui/button";
import { googleBusinessProfileUrl, reviewsData } from "@/data/reviewsData";
import TestimonialCard from "./TestimonialCard";

const TestimonialsSkeleton = () => (
  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
    {Array.from({ length: 3 }).map((_, index) => (
      <div key={index} className="h-[300px] rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-3">
          <div className="h-12 w-12 animate-pulse rounded-full bg-muted" />
          <div className="space-y-2">
            <div className="h-4 w-28 animate-pulse rounded bg-muted" />
            <div className="h-3 w-20 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="mb-5 h-4 w-28 animate-pulse rounded bg-muted" />
        <div className="space-y-3">
          <div className="h-3 w-full animate-pulse rounded bg-muted" />
          <div className="h-3 w-11/12 animate-pulse rounded bg-muted" />
          <div className="h-3 w-4/5 animate-pulse rounded bg-muted" />
        </div>
      </div>
    ))}
  </div>
);

const TestimonialsCarousel = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 250);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section className="section-padding overflow-hidden bg-gradient-to-b from-background via-card to-background">
      <div className="container">
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-secondary">Google Reviews</span>
            <h2 className="section-title mt-2">What Our Patients Say</h2>
            <p className="section-subtitle mx-0 mt-3">
              Trusted healthcare experiences shared by our patients
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="testimonial-swiper-prev flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-primary/30 hover:bg-primary hover:text-primary-foreground"
              aria-label="Previous review"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              className="testimonial-swiper-next flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-all hover:border-primary/30 hover:bg-primary hover:text-primary-foreground"
              aria-label="Next review"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {!isReady ? (
          <TestimonialsSkeleton />
        ) : (
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            loop
            speed={700}
            grabCursor
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{
              delay: 4200,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            navigation={{
              prevEl: ".testimonial-swiper-prev",
              nextEl: ".testimonial-swiper-next",
            }}
            pagination={{
              clickable: true,
              el: ".testimonial-swiper-pagination",
            }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="!overflow-visible"
          >
            {reviewsData.map((review) => (
              <SwiperSlide key={review.id} className="h-auto pb-2">
                <TestimonialCard review={review} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}

        <div className="mt-8 flex flex-col items-center justify-between gap-5 sm:flex-row">
          <div className="testimonial-swiper-pagination flex justify-center gap-2" />
          <a href={googleBusinessProfileUrl} target="_blank" rel="noopener noreferrer">
            <Button className="gradient-primary rounded-xl border-0 text-primary-foreground shadow-sm transition-transform hover:-translate-y-0.5">
              View More Reviews <ArrowRight size={16} />
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
