import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Calendar, MessageCircle, AlertTriangle } from "lucide-react";
import breadcrubImg from "@/assets/all-breadcrub.png";

const Contact = () => (
  <Layout>
    <section className="relative h-64 md:h-80 overflow-hidden">
      <img src={breadcrubImg} alt="Contact" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
        <AnimatedSection className="text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Contact Us</h1>
          <p className="text-primary-foreground/90 mt-2">Home / Contact</p>
        </AnimatedSection>
      </div>
    </section>

    {/* Contact Cards */}
    <section className="section-padding bg-card">
      <div className="container">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-20 relative z-10">
          {[
            { icon: Phone, title: "Phone", value: "+91 7709986763", href: "tel:+917709986763", color: "primary" },
            { icon: Mail, title: "Email", value: "kaparehospital.sp@gmail.com", href: "mailto:kaparehospital.sp@gmail.com", color: "secondary" },
            { icon: MapPin, title: "Address", value: "Perne Phata, Pune, Maharashtra, India", color: "accent" },
            { icon: Clock, title: "Hours", value: "Mon–Sat: 9 AM – 9 PM\nEmergency: 24/7", color: "primary" },
          ].map((c) => (
            <AnimatedSection key={c.title}>
              <div className="card-premium text-center py-8">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <c.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">{c.title}</h3>
                {c.href ? (
                  <a href={c.href} className="text-muted-foreground text-sm hover:text-primary transition-colors">{c.value}</a>
                ) : (
                  <p className="text-muted-foreground text-sm whitespace-pre-line">{c.value}</p>
                )}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>

    {/* Form + Map */}
    <section className="section-padding">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10">
          <AnimatedSection>
            <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Get in Touch</span>
            <h2 className="section-title mt-2 mb-6">Book Your Appointment Today</h2>
            <form className="space-y-4" action="https://api.web3forms.com/submit" method="POST">
              <input type="hidden" name="access_key" value="dee5297f-7e81-4481-8fa5-a2e99670bdf1" />
              <input type="hidden" name="subject" value="Contact Form - Kapare Hospital" />
              <input type="hidden" name="from_name" value="Kapare Hospital Website" />
              <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="name" type="text" placeholder="Full Name" required maxLength={100} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <input name="phone" type="tel" placeholder="Phone Number" required maxLength={15} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="email" type="email" placeholder="Email" maxLength={255} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <select name="department" className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="">Select Department</option>
                  <option>Paediatrics</option>
                  <option>Orthopaedics</option>
                  <option>Gynaecology</option>
                  <option>General Surgery</option>
                  <option>Dermatology</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <input name="preferred_date" type="date" className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                <textarea name="message" placeholder="Your Message (optional)" rows={1} maxLength={1000} className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full gradient-primary border-0 text-primary-foreground rounded-xl gap-2">
                <Calendar size={18} /> Request Appointment
              </Button>
            </form>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="rounded-2xl overflow-hidden h-full min-h-[300px] bg-muted flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60551.87368706086!2d73.84!3d18.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c1a0a0a0a0a0%3A0x0!2sPerne%20Phata%2C%20Pune!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 400 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kapare Hospital Location"
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>

    {/* Emergency + WhatsApp CTAs */}
    <section className="section-padding bg-card">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatedSection>
            <div className="card-premium gradient-primary text-center py-10">
              <AlertTriangle size={40} className="text-primary-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">Emergency?</h3>
              <p className="text-primary-foreground/80 mb-6">Our emergency team is available 24/7. Don't wait — call us now.</p>
              <a href="tel:+917709986763">
                <Button size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 rounded-xl gap-2">
                  <Phone size={18} /> Call Emergency
                </Button>
              </a>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <div className="card-premium text-center py-10" style={{ background: "#dcfce7" }}>
              <MessageCircle size={40} className="text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-display font-bold text-foreground mb-2">WhatsApp Us</h3>
              <p className="text-muted-foreground mb-6">Quick questions? Send us a message on WhatsApp for a fast response.</p>
              <a href="https://wa.me/917709986763?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Kapare%20Hospital." target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-xl gap-2 text-primary-foreground" style={{ background: "#075E54" }}>
                  <MessageCircle size={18} /> Chat on WhatsApp
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
