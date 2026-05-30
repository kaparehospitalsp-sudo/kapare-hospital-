import Layout from "@/components/layout/Layout";
import AnimatedSection from "@/components/AnimatedSection";
import { useState } from "react";
import breadcrubImg from "@/assets/all-breadcrub.png";
import galleryOperationTheatre from "@/assets/gallery-operation-theatre.jpg";
import galleryLabourRoomEntry from "@/assets/gallery-labour-room-entry.jpg";
import galleryReceptionWaitingArea from "@/assets/gallery-reception-waiting-area.jpg";
import galleryGeneralWardEntry from "@/assets/gallery-general-ward-entry.jpg";
import galleryPatientWard from "@/assets/gallery-patient-ward.jpg";
import galleryDeluxeRoom from "@/assets/gallery-deluxe-room.jpg";
import galleryOperationTheatreEntrance from "@/assets/gallery-operation-theatre-entrance.jpg";
import galleryHospitalExterior from "@/assets/gallery-hospital-exterior-new.jpg";
import galleryDoctorCabin from "@/assets/gallery-doctor-cabin.jpg";

const categories = ["All", "Hospital", "Facilities", "Patient Care", "Operation Theatre", "Consultation"];

const images = [
  { src: galleryHospitalExterior, label: "Hospital Exterior", cat: "Hospital" },
  { src: galleryReceptionWaitingArea, label: "Reception and Waiting Area", cat: "Facilities" },
  { src: galleryDoctorCabin, label: "Doctor Consultation Cabin", cat: "Consultation" },
  { src: galleryOperationTheatre, label: "Operation Theatre", cat: "Operation Theatre" },
  { src: galleryLabourRoomEntry, label: "Labour Room Entrance", cat: "Operation Theatre" },
  { src: galleryOperationTheatreEntrance, label: "Operation Theatre Entrance", cat: "Operation Theatre" },
  { src: galleryGeneralWardEntry, label: "General Ward Entrance", cat: "Patient Care" },
  { src: galleryPatientWard, label: "Patient Ward", cat: "Patient Care" },
  { src: galleryDeluxeRoom, label: "Deluxe Patient Room", cat: "Patient Care" },
];

const Gallery = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? images : images.filter((i) => i.cat === active);

  return (
    <Layout>
      <section className="relative h-64 md:h-80 overflow-hidden">
        <img src={breadcrubImg} alt="Gallery" className="w-full h-full object-cover" />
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
