import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { blogs } from "@/data/blogs";
import { ArrowRight, Clock, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import breadcrubImg from "@/assets/all-breadcrub.png";

const BlogDetail = () => {
  const { slug } = useParams();
  const post = blogs.find((item) => item.slug === slug);

  if (!post) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container text-center">
            <h1 className="section-title">Article Not Found</h1>
            <p className="section-subtitle mt-3">The blog article you are looking for is not available.</p>
            <Link to="/blog">
              <Button className="gradient-primary mt-6 rounded-xl border-0 text-primary-foreground">
                View All Blogs
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const currentIndex = blogs.findIndex((item) => item.slug === post.slug);
  const relatedPosts = blogs
    .map((_, index) => blogs[(currentIndex + index + 1) % blogs.length])
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  return (
    <Layout>
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={breadcrubImg} alt={post.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center px-4">
          <AnimatedSection className="text-center max-w-4xl">
            <h1 className="text-3xl md:text-5xl font-display font-bold leading-tight text-primary-foreground">
              {post.title}
            </h1>
            <p className="text-primary-foreground/90 mt-2">
              Home / Blog / {post.title}
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container grid gap-10 lg:grid-cols-[1fr_340px]">
          <AnimatedSection>
            <article className="rounded-2xl bg-card p-6 shadow-sm md:p-10">
              <img
                src={post.image}
                alt={post.imageAlt}
                width={1200}
                height={720}
                className="mb-8 h-auto w-full rounded-xl object-cover aspect-[5/3]"
              />
              <p className="text-lg leading-8 text-muted-foreground">{post.content.intro}</p>

              <div className="mt-10 space-y-9">
                {post.content.sections.map((section) => (
                  <section key={section.heading}>
                    <h2 className="font-display text-2xl font-bold text-foreground">{section.heading}</h2>
                    <p className="mt-3 leading-8 text-muted-foreground">{section.body}</p>
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-primary/10 bg-primary/5 p-6">
                <h2 className="font-display text-2xl font-bold text-foreground">Final Thoughts</h2>
                <p className="mt-3 leading-8 text-muted-foreground">{post.content.conclusion}</p>
              </div>
            </article>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="card-premium">
                <h3 className="font-display text-2xl font-bold text-foreground">Need Medical Advice?</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Contact Kapare Hospital for appointments, directions, or urgent care support.
                </p>
                <div className="mt-5 space-y-3">
                  <a href="tel:+917709986763" className="flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary">
                    <Phone size={18} className="text-primary" /> +91 7709986763
                  </a>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock size={18} className="text-primary" /> Mon-Sat: 9 AM - 9 PM
                  </div>
                </div>
                <Link to="/contact">
                  <Button className="gradient-primary mt-6 w-full rounded-xl border-0 text-primary-foreground">
                    Book Appointment
                  </Button>
                </Link>
              </div>

              <div className="card-premium">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.map((item) => (
                    <Link key={item.slug} to={`/blog/${item.slug}`} className="flex gap-3 rounded-xl p-2 transition-colors hover:bg-muted">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" className="h-16 w-20 rounded-lg object-cover" />
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-sm font-medium text-foreground">{item.title}</p>
                        <span className="mt-1 inline-flex items-center gap-1 text-xs text-primary">
                          Read <ArrowRight size={12} />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default BlogDetail;
