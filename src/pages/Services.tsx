import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar, ArrowRight, CheckCircle } from "lucide-react";
import { services } from "@/data/services";
import breadcrubImg from "@/assets/all-breadcrub.png";

const Services = () => (
  <Layout>
    <section className="relative h-64 md:h-80 overflow-hidden">
      <img src={breadcrubImg} alt="Our Services" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Our Services</h1>
          <p className="text-primary-foreground/90 mt-2">Home / Services</p>
        </AnimatedSection>
      </div>
    </section>

    <section className="section-padding">
      <div className="container space-y-16">
        {services.map((s, i) => (
          <AnimatedSection key={s.id}>
            <div id={s.slug} className="card-premium overflow-hidden p-0">
              <div className="grid lg:grid-cols-3">
                <div className={`relative min-h-[340px] md:min-h-[420px] ${i % 2 === 1 ? "lg:order-3" : ""}`}>
                  <img src={s.image} alt={s.imageAlt} loading="lazy" width={900} height={600} className="absolute inset-0 h-full w-full object-cover" />
                </div>
                <div className="p-6 md:p-8">
                  <span className="text-secondary font-semibold text-sm uppercase tracking-wider">{s.category}</span>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mt-2 mb-4">{s.title}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">{s.overview}</p>
                  <h3 className="font-semibold text-foreground mb-3">Treatment Approach</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">{s.approach}</p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={`/services/${s.slug}`}>
                      <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5 gap-1.5">
                        View Details <ArrowRight size={16} />
                      </Button>
                    </Link>
                    <Link to="/contact">
                      <Button className="gradient-primary border-0 text-primary-foreground rounded-xl gap-1.5">
                        <Calendar size={16} /> Book Consultation
                      </Button>
                    </Link>
                  </div>
                </div>
                <div>
                  <div className="bg-card p-6 md:p-8 lg:h-full">
                  <h3 className="font-semibold text-foreground mb-4">Common Conditions Treated</h3>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {s.conditions.map((c) => (
                      <li key={c} className="flex items-center gap-3 text-muted-foreground text-sm">
                        <CheckCircle size={18} className="text-accent shrink-0" /> {c}
                      </li>
                    ))}
                  </ul>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>

    <section className="gradient-primary section-padding py-16">
      <div className="container text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">Need Expert Medical Advice?</h2>
          <p className="text-primary-foreground/80 max-w-lg mx-auto mb-6">Our specialists are ready to help you with a personalized consultation.</p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl gap-2 px-8">
              <Calendar size={18} /> Book Appointment <ArrowRight size={16} />
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default Services;
