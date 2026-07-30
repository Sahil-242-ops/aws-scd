import { useState } from 'react';

const WEB3FORMS_KEY = 'f15c9890-a1e9-41b8-9b67-cf29f8902b25';

const CONTACT_INFO = [
  {
    icon: '✉️',
    title: 'Email Us',
    value: 'aws-sbg@piet.co.in',
    sub: 'Send us your queries anytime',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in',
    color: '#0072FF',
  },
  {
    icon: '📍',
    title: 'Venue',
    value: 'PIET Campus, Panipat',
    sub: 'NH-44, Samalkha, Panipat, Haryana 132102',
    href: '#venue',
    color: '#00F0FF',
  },
  {
    icon: '🎟️',
    title: 'Register',
    value: 'commudle.com/communities/aws-student-builder-group-piet',
    sub: 'Instant confirmation on Commudle',
    href: 'https://www.commudle.com/communities/aws-student-builder-group-piet',
    color: '#22C55E',
  },
];

const QUICK_CONNECT = [
  { img: 'https://cdn.simpleicons.org/whatsapp/FFFFFF', label: 'Join WhatsApp',  sub: 'Get quick updates',   href: 'https://chat.whatsapp.com/EmUhEaFVULDGS1MittXxKt', color: '#25D366', glowColor: 'rgba(37, 211, 102, 0.55)' },
  { img: 'https://cdn.simpleicons.org/meetup/FFFFFF', label: 'Meetup Events',  sub: 'Register for events', href: 'https://www.meetup.com/aws-sbg-at-panipat-institute-of-engineering-and-tech', color: '#ED1C40', glowColor: 'rgba(237, 28, 64, 0.55)' },
  { img: '/commudle-logo192.png', label: 'Join Commudle', sub: 'Indian dev community', href: 'https://www.commudle.com/communities/aws-student-builder-group-piet', color: '#5C2D91', glowColor: 'rgba(92, 45, 145, 0.65)' },
];

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: form.subject || 'New message from AWS SCD Panipat website',
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          message: form.message,
          from_name: 'AWS SCD Panipat Website',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' });
        setTimeout(() => setStatus('idle'), 6000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  }

  return (
    <section className="section" id="contact-form">
      <div className="wrap">
        <div className="section-tag">10 · GET IN TOUCH</div>
        <div className="section-head">
          <h2>Get In Touch</h2>
          <p>Have questions or want to join our community? We'd love to hear from you!</p>
        </div>

        <div className="contact-grid">
          {/* LEFT */}
          <div>
            <h3 className="contact-sub-head">Contact Information</h3>
            <div className="contact-info-list">
              {CONTACT_INFO.map(({ icon, title, value, sub, href, color }) => (
                <a
                  href={href}
                  key={title}
                  className="contact-info-card"
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  <div className="contact-info-icon" style={{ background: color }}>{icon}</div>
                  <div>
                    <div className="contact-info-title">{title}</div>
                    <div className="contact-info-value" style={{ color }}>{value}</div>
                    <div className="contact-info-sub">{sub}</div>
                  </div>
                </a>
              ))}
            </div>

            <h3 className="contact-sub-head" style={{ marginTop: '32px' }}>Quick Connect</h3>
            <div className="quick-connect-row">
              {QUICK_CONNECT.map(({ icon, img, label, sub, href, color, glowColor }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="quick-connect-btn"
                  style={{ background: color, '--glow-color': glowColor }}
                >
                  <span className="quick-connect-icon">
                    {img ? (
                      <img src={img} alt={label} style={{ width: '22px', height: '22px', objectFit: 'contain', verticalAlign: 'middle' }} />
                    ) : (
                      icon
                    )}
                  </span>
                  <span className="quick-connect-label">{label}</span>
                  <span className="quick-connect-sub">{sub}</span>
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="contact-form-card">
            <h3 className="contact-sub-head">Send us a Message</h3>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row-2">
                <div className="form-group">
                  <label htmlFor="firstName">First Name</label>
                  <input id="firstName" name="firstName" type="text" placeholder="Your first name" value={form.firstName} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label htmlFor="lastName">Last Name</label>
                  <input id="lastName" name="lastName" type="text" placeholder="Your last name" value={form.lastName} onChange={handleChange} required />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input id="email" name="email" type="email" placeholder="your.email@example.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input id="subject" name="subject" type="text" placeholder="What's this about?" value={form.subject} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Tell us more about your inquiry..." value={form.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="btn-form-submit" disabled={status === 'sending'}>
                {status === 'idle'    && '✉ Send Message'}
                {status === 'sending' && '⏳ Sending…'}
                {status === 'success' && '✅ Sent! We\'ll get back to you soon.'}
                {status === 'error'   && '❌ Failed. Please email us directly.'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
