import { useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  message: ''
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setStatus(`Thanks, ${formData.name || 'friend'}! Bayansulu will be excited to read your note.`);
    setFormData(initialForm);
  }

  return (
    <section className="contact-layout page-transition">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h1>Let us connect</h1>
        <p>
          Have a project idea, internship lead, game jam invitation, or feedback
          on Bayansulu's work? Send a quick note through the form.
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">
          Name
          <input
            id="name"
            name="name"
            onChange={handleChange}
            placeholder="Your name"
            required
            type="text"
            value={formData.name}
          />
        </label>

        <label htmlFor="email">
          Email
          <input
            id="email"
            autoComplete="email"
            inputMode="email"
            name="email"
            onChange={handleChange}
            placeholder="you@example.com"
            required
            type="text"
            value={formData.email}
          />
        </label>

        <label htmlFor="message">
          Message
          <textarea
            id="message"
            name="message"
            onChange={handleChange}
            placeholder="Write your message..."
            required
            rows="6"
            value={formData.message}
          />
        </label>

        <button className="button primary" type="submit">
          Send Message
        </button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </section>
  );
}
