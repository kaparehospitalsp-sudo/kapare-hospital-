import { Phone, ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import whatsappIcon from "@/assets/whatsapp-icon.svg";

const FloatingButtons = () => {
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* WhatsApp */}
      <a
        href="https://wa.me/917709986763?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Kapare%20Hospital."
        target="_blank"
        rel="noopener noreferrer"
        className="floating-btn bottom-24 right-4"
        style={{ background: "#25D366" }}
        aria-label="WhatsApp"
      >
        <img src={whatsappIcon} alt="" aria-hidden="true" className="h-11 w-11" />
      </a>

      {/* Call */}
      <a
        href="tel:+917709986763"
        className="floating-btn bottom-6 right-4 gradient-primary"
        aria-label="Call Now"
      >
        <Phone size={24} className="text-primary-foreground" />
      </a>

      {/* Scroll to top */}
      {showScroll && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="floating-btn bottom-6 left-4 bg-card border border-border text-foreground hover:bg-muted"
          aria-label="Scroll to top"
        >
          <ArrowUp size={22} />
        </button>
      )}
    </>
  );
};

export default FloatingButtons;
