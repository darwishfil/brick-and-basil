import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setError("Please fill in all fields.");
      setSent(false);
      return;
    }

    if (!form.email.includes("@")) {
      setError("Please enter a valid email address.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <div className="container page">
      <h1>Contact</h1>
      <div className="contact">
        <dl className="facts">
          <div>
            <dt>Address</dt>
            <dd>Main Street, Beirut</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>+961 1 555 012</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>hello@brickandbasil.com</dd>
          </div>
          <div>
            <dt>Hours</dt>
            <dd>Every day, 12:00 to 23:00</dd>
          </div>
        </dl>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <h2>Send us a message</h2>
          <label>
            Name
            <input name="name" value={form.name} onChange={handleChange} />
          </label>
          <label>
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" value={form.message} onChange={handleChange} />
          </label>

          {error && <p className="error">{error}</p>}
          {sent && <p className="success">Thanks, we got your message and will reply within a day.</p>}

          <button className="btn" type="submit">Send</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;