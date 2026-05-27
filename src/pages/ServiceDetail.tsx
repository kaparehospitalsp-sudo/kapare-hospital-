import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Calendar, CheckCircle, Clock, MapPin, Phone } from "lucide-react";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <Layout>
        <section className="section-padding">
          <div className="container text-center">
            <h1 className="section-title">Service Not Found</h1>
            <p className="section-subtitle mt-3">The service you are looking for is not available.</p>
            <Link to="/services">
              <Button className="gradient-primary border-0 text-primary-foreground rounded-xl mt-6">
                View Services
              </Button>
            </Link>
          </div>
        </section>
      </Layout>
    );
  }

  const relatedServices = services.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <Layout>
      <section className="relative min-h-[560px] md:min-h-[680px] overflow-hidden">
        <img src={service.image} alt={service.imageAlt} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-foreground/70" />
        <div className="relative container section-padding py-20 md:py-28">
          <AnimatedSection className="max-w-3xl">
            <span className="inline-flex rounded-full bg-primary-foreground/10 px-4 py-1.5 text-sm font-semibold text-primary-foreground backdrop-blur-sm">
              {service.category}
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-display font-bold text-primary-foreground leading-tight">
              {service.title} at Kapare Hospital
            </h1>
            <p className="mt-5 text-primary-foreground/85 text-base md:text-lg leading-relaxed max-w-2xl">
              {service.desc} Accessible care for patients from Perne Phata, Shikrapur, Wagholi, Lonikand, Koregaon Bhima and nearby areas.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact">
                <Button size="lg" className="gradient-primary border-0 text-primary-foreground rounded-xl gap-2">
                  <Calendar size={18} /> Book Appointment
                </Button>
              </Link>
              <a href="tel:+917709986763">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-xl gap-2">
                  <Phone size={18} /> Call Now
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container grid gap-10 lg:grid-cols-[1fr_360px]">
          <AnimatedSection>
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Overview</span>
            <h2 className="section-title mt-2">Specialized {service.title} Care in Perne Phata</h2>
            <p className="text-muted-foreground leading-relaxed mt-4">{service.overview}</p>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <div className="card-premium">
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Treatment Approach</h3>
                <p className="text-muted-foreground leading-relaxed">{service.approach}</p>
              </div>
              <div className="card-premium">
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">Why Patients Visit Us</h3>
                <ul className="space-y-3">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm text-muted-foreground">
                      <CheckCircle size={18} className="mt-0.5 shrink-0 text-accent" /> {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <h2 className="section-title">Conditions and Concerns Treated</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {service.conditions.map((condition) => (
                  <div key={condition} className="flex items-center gap-3 rounded-xl bg-card p-4 shadow-sm">
                    <CheckCircle size={18} className="shrink-0 text-accent" />
                    <span className="text-sm font-medium text-foreground">{condition}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <aside className="space-y-5 lg:sticky lg:top-28">
              <div className="card-premium">
                <h3 className="font-display text-2xl font-bold text-foreground">Book Consultation</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Speak with Kapare Hospital for appointments, directions, and urgent care support.
                </p>
                <div className="mt-5 space-y-3">
                  <a href="tel:+917709986763" className="flex items-center gap-3 text-sm font-medium text-foreground hover:text-primary">
                    <Phone size={18} className="text-primary" /> +91 7709986763
                  </a>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Clock size={18} className="text-primary" /> Mon-Sat: 9 AM - 9 PM
                  </div>
                  <div className="flex items-start gap-3 text-sm text-muted-foreground">
                    <MapPin size={18} className="mt-0.5 text-primary" /> Perne Phata, Pune, Maharashtra
                  </div>
                </div>
                <Link to="/contact">
                  <Button className="mt-6 w-full gradient-primary border-0 text-primary-foreground rounded-xl gap-2">
                    <Calendar size={16} /> Request Appointment
                  </Button>
                </Link>
              </div>

              <div className="card-premium">
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Other Services</h3>
                <div className="space-y-3">
                  {relatedServices.map((item) => (
                    <Link key={item.slug} to={`/services/${item.slug}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-muted transition-colors">
                      <img src={item.image} alt={item.imageAlt} loading="lazy" className="h-14 w-16 rounded-lg object-cover" />
                      <span className="flex-1 text-sm font-medium text-foreground">{item.title}</span>
                      <ArrowRight size={14} className="text-primary" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container max-w-3xl">
          <AnimatedSection className="text-center mb-10">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="section-title mt-2">Frequently Asked Questions</h2>
          </AnimatedSection>
          <div className="space-y-4">
            {service.faqs.map((faq) => (
              <AnimatedSection key={faq.q}>
                <div className="card-premium">
                  <h3 className="font-semibold text-foreground">{faq.q}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ServiceDetail;
