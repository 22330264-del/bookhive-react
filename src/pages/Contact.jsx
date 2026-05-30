import { useState } from "react";

const contactInfo = [
  { icon: "📧", label: "Email", val: "hello@bookhive.app" },
  { icon: "📍", label: "Location", val: "Beirut, Lebanon" },
  { icon: "🕒", label: "Hours", val: "Mon–Fri, 9am–6pm" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <div className="contact-grid">
        {/* Left: info */}
        <div className="contact-info">
          <p className="section-eyebrow">Get in Touch</p>
          <h1>We'd love to hear from you</h1>
          <p>
            Have a question about our collection? Want to suggest a book? Or just want to say hello?
            Drop us a message and we'll get back to you within 24 hours.
          </p>
          {contactInfo.map((c) => (
            <div className="contact-item" key={c.label}>
              <div className="contact-item-icon">{c.icon}</div>
              <div>
                <p className="contact-item-label">{c.label}</p>
                <p className="contact-item-val">{c.val}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: form */}
        <div className="contact-form">
          {submitted ? (
            <div className="form-success">
              <span className="check">✅</span>
              <strong style={{ display: "block", marginBottom: "8px", fontSize: "1.1rem" }}>
                Message sent, {form.name.split(" ")[0]}!
              </strong>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
                Thanks for reaching out. We'll get back to you at <strong>{form.email}</strong> within 24 hours.
              </p>
              <button
                className="btn-outline"
                style={{ marginTop: "24px" }}
                onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
              >
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handle} required />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handle} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="How can we help?" value={form.subject} onChange={handle} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell us more…" value={form.message} onChange={handle} required />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Send Message ✉️
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
