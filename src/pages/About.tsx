import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Shield, Star, Users, Eye, Calendar, Target, Compass } from "lucide-react";
import breadcrubImg from "@/assets/all-breadcrub.png";
import doctorDeepak from "@/assets/deepak.png";
import doctorPrashant from "@/assets/prashant.png";
import doctorSaylee from "@/assets/saylee.png";
import doctorVijaykumar from "@/assets/Vijaykumar Bhalerao.png";

const values = [
  { icon: Heart, title: "Compassion", desc: "Treating every patient with empathy and care." },
  { icon: Shield, title: "Trust", desc: "Building lasting relationships through transparency." },
  { icon: Star, title: "Clinical Excellence", desc: "Delivering the highest standard of medical care." },
  { icon: Users, title: "Accessibility", desc: "Making quality healthcare available to all." },
  { icon: Eye, title: "Patient Safety", desc: "Maintaining rigorous safety protocols at all times." },
];

const doctors = [
  {
    name: "Dr. Prashant S. Kapare",
    img: doctorPrashant,
    bio: "Dr. Prashant S. Kapare is a compassionate general practitioner delivering trusted, patient-focused healthcare with dedication and clinical excellence in Perne.",
    speciality: "General Practitioner",
    education: "BHMS, PGEMS",
    experience: "",
    mobile: "",
  },
  {
    name: "Dr. Saylee Shivarkar",
    img: doctorSaylee,
    bio: "Dr. Saylee Shivarkar is a compassionate Gynaecologist & Obstetrician dedicated to women's health, providing trusted and personalized care in Perne.",
    speciality: "Gynaecology & Obstetrics",
    education: "BAMS, CGO",
    experience: "2+ Years",
    mobile: "8043694606",
  },
  {
    name: "Dr. Deepak Narnaware",
    img: doctorDeepak,
    bio: "Dr. Deepak Narnaware is a skilled surgeon providing advanced, safe, and patient-focused surgical care with precision and compassionate treatment.",
    speciality: "General & Laparoscopic Surgeon",
    education: "MBBS, DNB (Surgery), FMAS",
    experience: "4+ Years",
    mobile: "8043694606",
  },
  {
    name: "Dr. Vijaykumar Bhalerao",
    img: doctorVijaykumar,
    bio: "Dr. Vijaykumar Bhalerao is a dedicated orthopaedic surgeon providing advanced bone, joint, and trauma care with precision and compassion.",
    speciality: "Orthopaedic Surgeon",
    education: "MBBS, MS (Ortho)",
    experience: "2+ Years",
    mobile: "8043694606",
  },
];

const About = () => (
  <Layout>
    {/* Hero Banner */}
    <section className="relative h-64 md:h-80 overflow-hidden">
      <img src={breadcrubImg} alt="Kapare Hospital" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">About Us</h1>
          <p className="text-primary-foreground/90 mt-2">Home / About</p>
        </AnimatedSection>
      </div>
    </section>

    {/* Intro */}
    <section className="section-padding bg-card">
      <div className="container max-w-4xl text-center">
        <AnimatedSection>
          <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Who We Are</span>
          <h2 className="section-title mt-2">Kapare Hospital</h2>
          <p className="text-muted-foreground leading-relaxed mt-4 text-base md:text-lg">
            Kapare Hospital is a trusted multispeciality hospital in Perne Phata, Pune, focused on delivering high-quality, affordable, and patient-centered healthcare. With modern facilities, experienced doctors, and a compassionate approach, we are committed to serving individuals and families with excellence.
          </p>
        </AnimatedSection>
      </div>
    </section>

    {/* Vision & Mission */}
    <section className="section-padding">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          <AnimatedSection>
            <div className="card-premium h-full">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Compass size={26} className="text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Vision</h3>
              <p className="text-muted-foreground leading-relaxed">
                To be a trusted center of accessible, high-quality, and compassionate healthcare for every patient.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="card-premium h-full">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4">
                <Target size={26} className="text-secondary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide expert medical care with integrity, empathy, affordability, and a commitment to patient well-being.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Values */}
    <section className="section-padding bg-card">
      <div className="container">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">Our Values</h2>
        </AnimatedSection>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.08}>
              <div className="text-center p-5">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <v.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Doctors */}
    <section className="section-padding">
      <div className="container">
        <AnimatedSection className="text-center mb-12">
          <h2 className="section-title">Meet Our Doctors</h2>
        </AnimatedSection>
        <div className="grid lg:grid-cols-2 gap-6">
          {doctors.map((d, i) => (
            <AnimatedSection key={d.name} delay={i * 0.1}>
              <div className="card-premium h-full">
                <div className="grid gap-6 sm:grid-cols-[180px_1fr] sm:items-start">
                  <img
                    src={d.img}
                    alt={d.name}
                    loading="lazy"
                    width={512}
                    height={640}
                    className="h-56 w-56 rounded-2xl object-cover shadow-md sm:h-44 sm:w-44"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-foreground">{d.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d.bio}</p>
                    <dl className="mt-5 space-y-2 text-sm">
                      <div>
                        <dt className="inline font-semibold text-foreground">Speciality: </dt>
                        <dd className="inline text-muted-foreground">{d.speciality}</dd>
                      </div>
                      <div>
                        <dt className="inline font-semibold text-foreground">Education: </dt>
                        <dd className="inline text-muted-foreground">{d.education}</dd>
                      </div>
                      {d.experience && (
                        <div>
                          <dt className="inline font-semibold text-foreground">Experience: </dt>
                          <dd className="inline text-muted-foreground">{d.experience}</dd>
                        </div>
                      )}
                      {d.mobile && (
                        <div>
                          <dt className="inline font-semibold text-foreground">Mobile: </dt>
                          <dd className="inline text-muted-foreground">
                            <a href={`tel:${d.mobile}`} className="hover:text-primary transition-colors">{d.mobile}</a>
                          </dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="gradient-primary section-padding py-16">
      <div className="container text-center">
        <AnimatedSection>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">Ready to Experience Better Healthcare?</h2>
          <Link to="/contact">
            <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl gap-2 px-8 mt-2">
              <Calendar size={18} /> Book Appointment
            </Button>
          </Link>
        </AnimatedSection>
      </div>
    </section>
  </Layout>
);

export default About;
