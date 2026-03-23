import ContactForm from "../../components/ContactForm";

export default function Contact() {
  return (
    <main className="contact-container">
      <div className="contact-box">
        <h1>Contact Us</h1>
        <p>Send us a message and we will get back to you.</p>
        <ContactForm />
      </div>
    </main>
  );
}