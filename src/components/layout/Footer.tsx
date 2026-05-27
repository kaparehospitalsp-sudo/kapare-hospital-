import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import kapareLogo from "@/assets/kapare_logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/80">
      <div className="container section-padding pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="mb-4">
              <Link to="/" className="inline-flex h-16 w-[195px] sm:h-20 sm:w-[244px] items-center" aria-label="Kapare Hospital home">
                <img src={kapareLogo} alt="Kapare Hospital" className="h-full w-full object-contain" />
              </Link>
            </div>
            <p className="text-sm leading-relaxed text-primary-foreground/60">
              Kapare Hospital is committed to delivering trusted, affordable, and compassionate healthcare for families in Perne Phata and surrounding areas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-primary-foreground font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: "Home", path: "/" },
                { label: "About Us", path: "/about" },
                { label: "Services", path: "/services" },
                { label: "Gallery", path: "/gallery" },
                { label: "Blog", path: "/blog" },
                { label: "Contact", path: "/contact" },
              ].map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="hover:text-primary-foreground transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-primary-foreground font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              {["Paediatrics", "Orthopaedics", "Gynaecology", "General Surgery", "Dermatology"].map((s) => (
                <li key={s}>
                  <Link to="/services" className="hover:text-primary-foreground transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-primary-foreground font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone size={16} className="mt-0.5 shrink-0 text-secondary" />
                <a href="tel:+917709986763" className="hover:text-primary-foreground transition-colors">+91 7709986763</a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={16} className="mt-0.5 shrink-0 text-secondary" />
                <a href="mailto:kaparehospital.sp@gmail.com" className="hover:text-primary-foreground transition-colors">kaparehospital.sp@gmail.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-secondary" />
                <span>Perne Phata, Pune, Maharashtra, India</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock size={16} className="mt-0.5 shrink-0 text-secondary" />
                <span>Mon – Sat: 9:00 AM – 9:00 PM<br />Emergency: 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-6 text-center text-xs text-primary-foreground/40">
          © {new Date().getFullYear()} Kapare Hospital. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
