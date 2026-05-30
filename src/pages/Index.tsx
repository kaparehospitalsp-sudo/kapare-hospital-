import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import TestimonialsCarousel from "@/components/testimonials/TestimonialsCarousel";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Phone, Calendar, Clock, Users, Shield,
  Stethoscope, Building2, HandHeart,
  ShieldCheck, Eye, ChevronRight, MessageCircle, ArrowRight,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { services } from "@/data/services";
import { featuredBlogs } from "@/data/blogs";
import heroImg from "@/assets/hero-hospital.jpg";
import heroSlide from "@/assets/slide.png";
import breadcrubImg from "@/assets/all-breadcrub.png";
import aboutOne from "@/assets/about-1.JPG";
import aboutTwo from "@/assets/about-2.JPG";
import aboutThree from "@/assets/about-3.JPG";
import aboutFour from "@/assets/about-4.JPG";
import galleryOperationTheatre from "@/assets/gallery-operation-theatre.jpg";
import galleryReceptionWaitingArea from "@/assets/gallery-reception-waiting-area.jpg";
import galleryPatientWard from "@/assets/gallery-patient-ward.jpg";
import galleryDeluxeRoom from "@/assets/gallery-deluxe-room.jpg";
import galleryHospitalExterior from "@/assets/gallery-hospital-exterior-new.jpg";
import galleryDoctorCabin from "@/assets/gallery-doctor-cabin.jpg";

const whyChoose = [
  { icon: Users, title: "Experienced Medical Team", desc: "Our team of seasoned doctors brings years of specialized medical expertise." },
  { icon: HandHeart, title: "Patient-Centered Care", desc: "Every treatment plan is designed around the individual needs of our patients." },
  { icon: Shield, title: "Affordable Treatment", desc: "Quality healthcare that is accessible and fairly priced for all families." },
  { icon: Building2, title: "Modern Infrastructure", desc: "State-of-the-art facilities equipped with advanced medical technology." },
  { icon: ShieldCheck, title: "Safe Surgical Care", desc: "Rigorous safety protocols ensuring secure surgical procedures." },
  { icon: Eye, title: "Personalized Attention", desc: "Dedicated care with thorough follow-ups and continuous support." },
];

const galleryImages = [
  { src: galleryHospitalExterior, label: "Hospital Exterior" },
  { src: galleryReceptionWaitingArea, label: "Reception and Waiting Area" },
  { src: galleryDoctorCabin, label: "Doctor Consultation Cabin" },
  { src: galleryOperationTheatre, label: "Operation Theatre" },
  { src: galleryPatientWard, label: "Patient Ward" },
  { src: galleryDeluxeRoom, label: "Deluxe Patient Room" },
];

const faqs = [
  { q: "What are the hospital timings?", a: "We are open Monday to Saturday, 9:00 AM to 9:00 PM. Emergency services are available 24/7." },
  { q: "Do you offer emergency services?", a: "Yes, Kapare Hospital provides round-the-clock emergency and trauma care." },
  { q: "How can I book an appointment?", a: "You can book via phone (+91 7709986763), WhatsApp, or through the contact form on our website." },
  { q: "What specialities are available?", a: "We offer Paediatrics, Orthopaedics, Gynaecology, General Surgery, and Dermatology." },
  { q: "Is the hospital affordable?", a: "Yes, we are committed to providing quality healthcare at fair and accessible prices for all families." },
];

function Counter({ end, suffix = "", label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = Math.max(1, Math.floor(end / 40));
        const interval = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(interval); }
          else setCount(start);
        }, 30);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-display font-bold text-primary">
        {count}{suffix}
      </div>
      <div className="text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

const Index = () => {
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  return (
    <Layout>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroSlide} alt="Kapare Hospital building" width={1920} height={1080} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-foreground/70" />
        </div>
        <div className="relative container section-padding py-20 md:py-32 lg:py-40">
          <div className="max-w-2xl">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-primary-foreground text-sm px-4 py-1.5 rounded-full mb-6">
                <Clock size={14} /> 24/7 Emergency Support
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-tight mb-5 text-balance">
                Trusted Multispeciality Care for Your Family
              </h1>
              <p className="text-primary-foreground/80 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
                Kapare Hospital provides expert, affordable, and compassionate healthcare in Perne Phata, Pune — with modern facilities, experienced doctors, and patient-first treatment.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact">
                  <Button size="lg" className="gradient-primary border-0 text-primary-foreground rounded-xl gap-2 text-base px-6">
                    <Calendar size={18} /> Book Appointment
                  </Button>
                </Link>
                <a href="tel:+917709986763">
                  <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-xl gap-2 text-base px-6">
                    <Phone size={18} /> Call Now
                  </Button>
                </a>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-4 mt-10">
                {[
                  { icon: Clock, label: "24/7 Emergency" },
                  { icon: Stethoscope, label: "Experienced Doctors" },
                  { icon: Shield, label: "Affordable Care" },
                  { icon: Building2, label: "Modern Facilities" },
                ].map((h) => (
                  <div key={h.label} className="flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm px-3 py-2 rounded-xl text-primary-foreground text-sm">
                    <h.icon size={16} className="text-secondary" /> {h.label}
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-padding bg-card">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">About Us</span>
              <h2 className="section-title mt-2">About Kapare Hospital</h2>
              <p className="text-muted-foreground leading-relaxed mt-4">
                Kapare Hospital is a trusted multispeciality healthcare center in Perne Phata, Pune, dedicated to providing reliable, affordable, and quality medical care. From routine consultations to advanced treatments and surgeries, we focus on compassionate service, clinical excellence, and patient comfort.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Link to="/about">
                  <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5">Read More</Button>
                </Link>
                <Link to="/contact">
                  <Button className="gradient-primary border-0 text-primary-foreground rounded-xl gap-1.5">
                    <Calendar size={16} /> Book Appointment
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <img src={aboutOne} alt="Kapare Hospital facility" loading="lazy" width={960} height={640} className="rounded-2xl object-cover h-48 w-full" />
                <img src={aboutTwo} alt="Kapare Hospital reception area" loading="lazy" width={960} height={640} className="rounded-2xl object-cover h-48 w-full mt-8" />
                <img src={aboutThree} alt="Kapare Hospital patient care room" loading="lazy" width={960} height={640} className="rounded-2xl object-cover h-48 w-full" />
                <img src={aboutFour} alt="Kapare Hospital operation theatre" loading="lazy" width={960} height={640} className="rounded-2xl object-cover h-48 w-full mt-8" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">What We Offer</span>
            <h2 className="section-title mt-2">Our Specialities</h2>
            <p className="section-subtitle mt-3">Comprehensive healthcare services delivered by experienced specialists.</p>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <div className="card-premium h-full overflow-hidden p-0 flex flex-col">
                  <Link to={`/services/${s.slug}`} className="block overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      loading="lazy"
                      width={900}
                      height={600}
                      className="h-auto w-full aspect-[3/2] object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-secondary">{s.category}</span>
                    <h3 className="font-display text-xl font-semibold text-foreground mb-2">{s.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1">{s.desc}</p>
                    <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-4 hover:gap-2 transition-all">
                      Learn More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5 gap-1.5">
                View All Services <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section-padding bg-card">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
            <h2 className="section-title mt-2">Why Patients Trust Kapare Hospital</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((w, i) => (
              <AnimatedSection key={w.title} delay={i * 0.08}>
                <div className="flex gap-4 p-5 rounded-2xl hover:bg-muted/50 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <w.icon size={22} className="text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">{w.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* EMERGENCY CTA */}
      <section className="relative overflow-hidden section-padding py-16">
        <img src={breadcrubImg} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-primary/80" />
        <div className="relative container text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              We're Available When You Need Us Most
            </h2>
            <p className="text-primary-foreground/80 max-w-xl mx-auto mb-8">
              From emergency support to planned treatment, our team is ready to help you with expert and compassionate care.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href="tel:+917709986763">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl gap-2 px-6">
                  <Phone size={18} /> Call Now
                </Button>
              </a>
              <Link to="/contact">
                <Button size="lg" variant="outline" className="border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground hover:text-primary rounded-xl gap-2 px-6">
                  <Calendar size={18} /> Book Appointment
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* STATS */}
      <section className="section-padding">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <Counter end={1000} suffix="+" label="Satisfied Patients" />
            <Counter end={95} suffix="%" label="Patient Satisfaction" />
            <Counter end={24} suffix="/7" label="Support Available" />
            <Counter end={5} suffix="+" label="Core Specialities" />
          </div>
        </div>
      </section>

      <TestimonialsCarousel />

      {/* BLOG PREVIEW */}
      <section className="section-padding bg-card">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Our Blog</span>
            <h2 className="section-title mt-2">Health Tips & Latest Updates</h2>
          </AnimatedSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBlogs.map((b, i) => (
              <AnimatedSection key={b.title} delay={i * 0.1}>
                <div className="card-premium overflow-hidden p-0">
                  <Link to={`/blog/${b.slug}`} className="block overflow-hidden">
                    <img src={b.image} alt={b.imageAlt} loading="lazy" width={960} height={640} className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105" />
                  </Link>
                  <div className="p-6">
                    <span className="text-xs text-muted-foreground">{b.date}</span>
                    <Link to={`/blog/${b.slug}`} className="hover:text-primary transition-colors">
                      <h3 className="font-display font-semibold text-foreground mt-1 mb-2">{b.title}</h3>
                    </Link>
                    <p className="text-muted-foreground text-sm leading-relaxed">{b.excerpt}</p>
                    <Link to={`/blog/${b.slug}`} className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-3 hover:gap-2 transition-all">
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section-padding">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Gallery</span>
            <h2 className="section-title mt-2">Our Hospital Gallery</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((g, i) => (
              <AnimatedSection key={g.label} delay={i * 0.08}>
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
                  <img src={g.src} alt={g.label} loading="lazy" width={960} height={640} className="w-full h-40 md:h-52 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end p-4">
                    <span className="text-primary-foreground text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">{g.label}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery">
              <Button variant="outline" className="rounded-xl border-primary text-primary hover:bg-primary/5 gap-1.5">
                View Full Gallery <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT / APPOINTMENT */}
      <section className="section-padding bg-card" id="appointment">
        <div className="container">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Contact</span>
            <h2 className="section-title mt-2">Book Your Appointment Today</h2>
          </AnimatedSection>
          <div className="grid lg:grid-cols-5 gap-8">
            <AnimatedSection className="lg:col-span-3">
              <form className="card-premium space-y-4" action="https://api.web3forms.com/submit" method="POST">
                <input type="hidden" name="access_key" value="dee5297f-7e81-4481-8fa5-a2e99670bdf1" />
                <input type="hidden" name="subject" value="Home Appointment Form - Kapare Hospital" />
                <input type="hidden" name="from_name" value="Kapare Hospital Website" />
                <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="name" type="text" placeholder="Full Name" required maxLength={100} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <input name="phone" type="tel" placeholder="Phone Number" required maxLength={15} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="email" type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <select name="department" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
                    <option value="">Select Department</option>
                    <option>Paediatrics</option>
                    <option>Orthopaedics</option>
                    <option>Gynaecology</option>
                    <option>General Surgery</option>
                    <option>Dermatology</option>
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="preferred_date" type="date" className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                  <textarea name="message" placeholder="Message (optional)" rows={1} maxLength={1000} className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
                </div>
                <Button type="submit" size="lg" className="w-full gradient-primary border-0 text-primary-foreground rounded-xl gap-2">
                  <Calendar size={18} /> Request Appointment
                </Button>
              </form>
            </AnimatedSection>
            <AnimatedSection delay={0.2} className="lg:col-span-2 space-y-4">
              {[
                { icon: Phone, title: "Phone", value: "+91 7709986763", href: "tel:+917709986763" },
                { icon: MessageCircle, title: "Email", value: "kaparehospital.sp@gmail.com", href: "mailto:kaparehospital.sp@gmail.com" },
                { icon: Building2, title: "Address", value: "Perne Phata, Pune, Maharashtra, India" },
                { icon: Clock, title: "Working Hours", value: "Mon–Sat: 9 AM – 9 PM | Emergency: 24/7" },
              ].map((c) => (
                <div key={c.title} className="card-premium flex items-start gap-4 py-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <c.icon size={20} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm">{c.title}</h4>
                    {c.href ? (
                      <a href={c.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">{c.value}</a>
                    ) : (
                      <p className="text-muted-foreground text-sm">{c.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding">
        <div className="container max-w-3xl">
          <AnimatedSection className="text-center mb-12">
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">FAQ</span>
            <h2 className="section-title mt-2">Frequently Asked Questions</h2>
          </AnimatedSection>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <button
                  onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  className="w-full card-premium text-left"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-foreground text-sm md:text-base pr-4">{f.q}</h3>
                    <ChevronRight size={18} className={`text-muted-foreground shrink-0 transition-transform ${faqOpen === i ? "rotate-90" : ""}`} />
                  </div>
                  {faqOpen === i && (
                    <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{f.a}</p>
                  )}
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
