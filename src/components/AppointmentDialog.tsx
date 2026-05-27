import { FormEvent, ReactNode } from "react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";
import appointmentImg from "@/assets/gallery-consultation.jpg";

const hospitalEmail = "kaparehospital.sp@gmail.com";

type AppointmentDialogProps = {
  children: ReactNode;
  onOpen?: () => void;
};

const AppointmentDialog = ({ children, onOpen }: AppointmentDialogProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const phone = String(formData.get("phone") || "");
    const treatment = String(formData.get("treatment") || "");
    const date = String(formData.get("date") || "");
    const message = String(formData.get("message") || "");

    const subject = `Appointment Request - ${treatment || "Kapare Hospital"}`;
    const body = [
      "New appointment request from Kapare Hospital website:",
      "",
      `Full Name: ${name}`,
      `Email: ${email}`,
      `Phone Number: ${phone}`,
      `Selected Treatment: ${treatment}`,
      `Preferred Date: ${date || "Not provided"}`,
      "",
      "Message:",
      message || "Not provided",
    ].join("\n");

    window.location.href = `mailto:${hospitalEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <Dialog>
      <DialogTrigger asChild onClick={onOpen}>
        {children}
      </DialogTrigger>
      <DialogContent className="max-h-[92vh] max-w-5xl overflow-y-auto p-0 sm:rounded-xl">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="hidden md:block p-8 pr-0">
            <img src={appointmentImg} alt="Doctor consultation appointment" className="h-full min-h-[520px] w-full rounded-lg object-cover" />
          </div>
          <div className="p-6 md:p-8">
            <DialogTitle className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Appointment
            </DialogTitle>
            <p className="mt-2 text-sm text-muted-foreground">
              Fill the form and send your appointment request to Kapare Hospital.
            </p>

            <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="appointment-name" className="text-sm font-medium text-foreground">
                  Full Name*
                </label>
                <input
                  id="appointment-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Full Name*"
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label htmlFor="appointment-email" className="text-sm font-medium text-foreground">
                  Enter Email*
                </label>
                <input
                  id="appointment-email"
                  name="email"
                  type="email"
                  required
                  maxLength={255}
                  placeholder="Email Address*"
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label htmlFor="appointment-phone" className="text-sm font-medium text-foreground">
                  Enter Phone Number*
                </label>
                <input
                  id="appointment-phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={15}
                  placeholder="Phone Number*"
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label htmlFor="appointment-treatment" className="text-sm font-medium text-foreground">
                  Select Treatment*
                </label>
                <select
                  id="appointment-treatment"
                  name="treatment"
                  required
                  defaultValue=""
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                >
                  <option value="" disabled>
                    Select Treatment...
                  </option>
                  {services.map((service) => (
                    <option key={service.slug} value={service.title}>
                      {service.title}
                    </option>
                  ))}
                  <option value="Emergency Services">Emergency Services</option>
                  <option value="Trauma Care">Trauma Care</option>
                </select>
              </div>

              <div>
                <label htmlFor="appointment-date" className="text-sm font-medium text-foreground">
                  Preferred Date
                </label>
                <input
                  id="appointment-date"
                  name="date"
                  type="date"
                  className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <div>
                <label htmlFor="appointment-message" className="text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="appointment-message"
                  name="message"
                  rows={3}
                  maxLength={1000}
                  placeholder="Tell us briefly about your concern"
                  className="mt-2 w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>

              <Button type="submit" size="lg" className="w-full gradient-primary border-0 text-primary-foreground rounded-xl">
                Submit Appointment Request
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AppointmentDialog;
