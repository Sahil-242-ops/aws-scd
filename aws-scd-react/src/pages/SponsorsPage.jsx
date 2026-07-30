import { useState } from 'react';
import { Link } from 'react-router-dom';
import './SponsorsPage.css';

const WEB3FORMS_KEY = 'f15c9890-a1e9-41b8-9b67-cf29f8902b25';

const SPONSOR_PACKAGES = [
  {
    tier: 'TITLE SPONSOR',
    price: '₹1,50,000',
    featured: true,
    tag: 'FEATURED TIER',
    perks: [
      'Speaking / Keynote Slot',
      'Exclusive Track Branding on Social media',
      'On-Ground Booth on prime Space',
      'Logo on Stage Backdrop and attendee badges',
      'Participants Database Access*',
      '5 Complimentary pass',
    ],
  },
  {
    tier: 'PLATINUM',
    price: '₹80,000',
    featured: false,
    tag: 'AVAILABLE TIER',
    perks: [
      'Logo on event website & materials',
      'Social media mention',
      'Exhibit / booth space',
      'Optional workshop or breakout slot',
      '3 complimentary passes',
    ],
  },
  {
    tier: 'GOLD',
    price: '₹50,000',
    featured: false,
    tag: 'AVAILABLE TIER',
    perks: [
      'Logo on event website & materials',
      'Exhibit space',
      '2 complimentary passes',
      'Post-event recognition',
    ],
  },
  {
    tier: 'SILVER',
    price: '₹30,000',
    featured: false,
    tag: 'AVAILABLE TIER',
    perks: [
      'Logo on event website & materials',
      '1 complimentary pass',
      'Post-event recognition',
    ],
  },
];

export default function SponsorsPage() {
  const [form, setForm] = useState({
    companyName: '',
    contactName: '',
    email: '',
    tierInterest: 'Title Sponsor - ₹1,50,000',
    additionalDetails: '',
  });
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
          subject: `Sponsorship Application - ${form.companyName} (${form.tierInterest})`,
          company_name: form.companyName,
          name: form.contactName,
          email: form.email,
          tier_interest: form.tierInterest,
          message: form.additionalDetails,
          from_name: 'AWS SCD Sponsorship Portal',
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setForm({
          companyName: '',
          contactName: '',
          email: '',
          tierInterest: 'Title Sponsor - ₹1,50,000',
          additionalDetails: '',
        });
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
    <div className="sponsors-page-root">
      {/* Top Nav Back Link */}
      <div className="sp-top-nav">
        <div className="wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" className="sp-back-link">
            ← BACK TO HOME
          </Link>
          <div className="sp-top-badge">
            <span className="jet-dot" />
            BECOME A SPONSOR 2026
          </div>
        </div>
      </div>

      {/* Main Header */}
      <section className="sp-header-section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <div className="jet-tag" style={{ margin: '0 auto 16px' }}>
            05.PRTN / SPONSORSHIP
          </div>
          <h1 className="sp-main-h1">CONSTRUCTORS &amp; PARTNERS</h1>
          <p className="sp-main-sub">
            Partner with one of the region's largest student-led technology events focused on AI, Cloud, AWS, DevOps, Innovation, and Developer Communities.
          </p>
        </div>
      </section>

      {/* Section 1: Packages */}
      <section className="sp-packages-section">
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div className="sp-sub-tag">AVAILABLE TIERS</div>
            <h2 className="sp-sec-h2">SPONSORSHIP PACKAGES</h2>
          </div>

          <div className="sp-packages-grid">
            {SPONSOR_PACKAGES.map(({ tier, price, featured, tag, perks }) => (
              <div key={tier} className={`sp-package-card ${featured ? 'featured' : ''}`}>
                <div className="sp-card-tag">{tag}</div>
                <h3 className="sp-tier-name">{tier}</h3>
                <div className="sp-tier-price">{price}</div>

                <ul className="sp-perks-list">
                  {perks.map((perk, i) => (
                    <li key={i}>
                      <span className="sp-bullet">›</span> {perk}
                    </li>
                  ))}
                </ul>

                <button
                  className="sp-select-btn"
                  onClick={() => {
                    setForm((f) => ({ ...f, tierInterest: `${tier} - ${price}` }));
                    document.getElementById('application-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  SELECT {tier} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Join the Grid / Application Form */}
      <section className="sp-form-section" id="application-form">
        <div className="wrap">
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div className="sp-sub-tag">APPLICATION</div>
            <h2 className="sp-sec-h2">JOIN THE GRID</h2>
            <p className="sp-form-sub">
              Interested in partnering with us? Fill out the form below and our team will get back to you within 48 hours.
            </p>
          </div>

          <div className="sp-form-card">
            <div className="sp-form-header">
              <h3>SPONSORSHIP APPLICATION</h3>
              <span className="sp-required-lbl">ALL FIELDS ARE REQUIRED</span>
            </div>

            <form onSubmit={handleSubmit} className="sp-grid-form">
              <div className="sp-form-group">
                <label htmlFor="companyName">COMPANY NAME</label>
                <input
                  id="companyName"
                  name="companyName"
                  type="text"
                  placeholder="Enter company name"
                  value={form.companyName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="sp-form-row-2">
                <div className="sp-form-group">
                  <label htmlFor="contactName">CONTACT NAME</label>
                  <input
                    id="contactName"
                    name="contactName"
                    type="text"
                    placeholder="Your name"
                    value={form.contactName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="sp-form-group">
                  <label htmlFor="email">EMAIL ADDRESS</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@company.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="sp-form-group">
                <label htmlFor="tierInterest">SPONSORSHIP TIER INTEREST</label>
                <select
                  id="tierInterest"
                  name="tierInterest"
                  value={form.tierInterest}
                  onChange={handleChange}
                  required
                >
                  <option value="Title Sponsor - ₹1,50,000">Title Sponsor - ₹1,50,000</option>
                  <option value="Platinum - ₹80,000">Platinum - ₹80,000</option>
                  <option value="Gold - ₹50,000">Gold - ₹50,000</option>
                  <option value="Silver - ₹30,000">Silver - ₹30,000</option>
                  <option value="Custom Inquiry">Custom Inquiry / Other</option>
                </select>
              </div>

              <div className="sp-form-group">
                <label htmlFor="additionalDetails">ADDITIONAL DETAILS</label>
                <textarea
                  id="additionalDetails"
                  name="additionalDetails"
                  rows={4}
                  placeholder="Tell us about your goals and how you'd like to partner with us..."
                  value={form.additionalDetails}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="btn-submit-proposal" disabled={status === 'sending'}>
                {status === 'idle' && '🚀 SUBMIT PROPOSAL'}
                {status === 'sending' && '⏳ SUBMITTING PROPOSAL…'}
                {status === 'success' && '✅ PROPOSAL SUBMITTED SUCCESSFULLY!'}
                {status === 'error' && '❌ FAILED TO SUBMIT. PLEASE EMAIL AWS-SBG@PIET.CO.IN'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
