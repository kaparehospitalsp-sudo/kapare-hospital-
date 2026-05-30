import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { blogs } from "@/data/blogs";
import breadcrubImg from "@/assets/all-breadcrub.png";

const Blog = () => {
  const [search, setSearch] = useState("");
  const filtered = blogs.filter((b) => b.title.toLowerCase().includes(search.toLowerCase()) || b.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={breadcrubImg} alt="Blog" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Health Blog</h1>
            <p className="text-primary-foreground/90 mt-2">Home / Blog</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="max-w-md mx-auto mb-10 relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              maxLength={100}
              className="w-full pl-11 pr-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 0.08}>
                <div className="card-premium overflow-hidden p-0 h-full flex flex-col">
                  <Link to={`/blog/${b.slug}`} className="block overflow-hidden">
                    <img src={b.image} alt={b.imageAlt} loading="lazy" width={960} height={640} className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105" />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs text-muted-foreground">{b.date}</span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{b.category}</span>
                    </div>
                    <Link to={`/blog/${b.slug}`} className="hover:text-primary transition-colors">
                      <h3 className="font-display font-semibold text-foreground mb-2">{b.title}</h3>
                    </Link>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{b.excerpt}</p>
                    <Link to={`/blog/${b.slug}`} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 hover:gap-2 transition-all">
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground mt-10">No articles found matching your search.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
