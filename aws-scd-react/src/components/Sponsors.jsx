const TIERS = [
  {
    tier: 'TITLE',
    name: 'Title Partner',
    desc: 'Top-billed logo placement, keynote slot, main stage banner.',
    subject: 'Title%20Sponsorship%20Enquiry',
  },
  {
    tier: 'GOLD',
    name: 'Gold Partner',
    desc: 'Logo on hero, expo booth, breakout session slot.',
    subject: 'Gold%20Sponsorship%20Enquiry',
  },
  {
    tier: 'SILVER',
    name: 'Silver Partner',
    desc: 'Logo on website, booth space at expo hall.',
    subject: 'Silver%20Sponsorship%20Enquiry',
  },
  {
    tier: 'COMMUNITY',
    name: 'Community Partner',
    desc: 'Logo on site, swag bag inclusion.',
    subject: 'Community%20Sponsorship%20Enquiry',
  },
];

export default function Sponsors() {
  return (
    <section className="section" id="sponsors">
      <div className="wrap">
        <div className="section-tag">05 · PARTNERS &amp; SPONSORS</div>
        <div className="section-head">
          <h2>Event Sponsors</h2>
          <p>Supporting Haryana's premier student cloud initiative.</p>
        </div>
        <div className="grid-4">
          {TIERS.map(({ tier, name, desc, subject }) => (
            <div
              className="feature-card"
              key={tier}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}
            >
              <div>
                <div className="num">{tier}</div>
                <h3>{name}</h3>
                <p>{desc}</p>
              </div>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in&su=${subject}`}
                target="_blank"
                rel="noreferrer"
                className="btn-hero-secondary"
                style={{ padding: '10px 16px', fontSize: '13px', textAlign: 'center', display: 'block', marginTop: '12px' }}
              >
                ENQUIRE NOW
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
