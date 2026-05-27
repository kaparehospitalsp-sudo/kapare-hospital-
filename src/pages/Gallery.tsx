import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { useState } from "react";
import heroImg from "@/assets/hero-hospital.jpg";
import galleryConsultation from "@/assets/gallery-consultation.jpg";
import galleryReception from "@/assets/gallery-reception.jpg";
import galleryOt from "@/assets/gallery-ot.jpg";
import galleryPatientCare from "@/assets/gallery-patient-care.jpg";
import galleryDiagnostic from "@/assets/gallery-diagnostic.jpg";

const categories = ["All", "Hospital", "Facilities", "Patient Care", "Procedures", "Team"];

const images = [
  { src: heroImg, label: "Hospital Exterior", cat: "Hospital" },
  { src: galleryReception, label: "Reception Area", cat: "Facilities" },
  { src: galleryConsultation, label: "Consultation Room", cat: "Facilities" },
  { src: galleryOt, label: "Operation Theatre", cat: "Procedures" },
  { src: galleryPatientCare, label: "Patient Room", cat: "Patient Care" },
  { src: galleryDiagnostic, label: "Diagnostic Lab", cat: "Facilities" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? images : images.filter((i) => i.cat === active);

  return (
    <Layout>
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={heroImg} alt="Gallery" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60 flex items-center justify-center">
          <AnimatedSection className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">Gallery</h1>
            <p className="text-primary-foreground/90 mt-2">Home / Gallery</p>
          </AnimatedSection>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-2 mb-10">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === c ? "gradient-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-primary/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((g, i) => (
              <AnimatedSection key={`${g.label}-${i}`} delay={i * 0.05}>
                <div className="relative rounded-2xl overflow-hidden group">
                  <img src={g.src} alt={g.label} loading="lazy" width={960} height={640} className="w-full h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors flex items-end p-5">
                    <span className="text-primary-foreground font-medium opacity-0 group-hover:opacity-100 transition-opacity">{g.label}</span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
