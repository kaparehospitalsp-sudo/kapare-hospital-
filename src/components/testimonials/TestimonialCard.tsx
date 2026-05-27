import { Star } from "lucide-react";

type TestimonialCardProps = {
  review: {
    name: string;
    initials: string;
    rating: number;
    text: string;
    date: string;
  };
};

const TestimonialCard = ({ review }: TestimonialCardProps) => {
  return (
    <article
      className="group flex h-full min-h-[300px] flex-col rounded-2xl border border-white/70 bg-white/80 p-6 shadow-[0_16px_45px_-28px_hsl(201_82%_30%_/_0.45)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/20 hover:shadow-[0_22px_55px_-30px_hsl(201_82%_30%_/_0.55)]"
      itemScope
      itemType="https://schema.org/Review"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-sm font-bold text-primary-foreground shadow-sm">
            {review.initials}
          </div>
          <div>
            <h3 className="font-sans text-base font-semibold text-foreground" itemProp="author">
              {review.name}
            </h3>
            <p className="text-xs text-muted-foreground">Verified Patient</p>
          </div>
        </div>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card font-sans text-lg font-semibold text-[#4285f4]">
          G
        </div>
      </div>

      <div
        className="mb-4 flex items-center gap-1"
        itemProp="reviewRating"
        itemScope
        itemType="https://schema.org/Rating"
        aria-label={`${review.rating} out of 5 stars`}
      >
        <meta itemProp="ratingValue" content={String(review.rating)} />
        <meta itemProp="bestRating" content="5" />
        {Array.from({ length: 5 }).map((_, index) => (
          <Star
            key={index}
            size={18}
            className={index < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-muted text-muted"}
          />
        ))}
      </div>

      <p className="flex-1 text-sm leading-7 text-muted-foreground" itemProp="reviewBody">
        "{review.text}"
      </p>

      <time className="mt-5 text-xs font-medium text-muted-foreground" dateTime={new Date(review.date).toISOString()} itemProp="datePublished">
        {review.date}
      </time>
    </article>
  );
};

export default TestimonialCard;
