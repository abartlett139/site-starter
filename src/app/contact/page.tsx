import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return (
    <div className="site-shell page-stack">
      <section className="section-header">
        <p className="eyebrow">Contact</p>
        <h1>Contact</h1>
      </section>

      <section className="panel contact-panel" aria-label="Contact form">
        <ContactForm />
      </section>
    </div>
  );
}
