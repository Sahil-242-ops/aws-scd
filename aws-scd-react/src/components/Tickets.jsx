const TICKETS = [
  {
    name: 'Student Pass',
    price: 'FREE',
    highlight: false,
    perks: [
      'Full-day access to all tracks',
      'Lunch & refreshment included',
      'Participation Certificate + Credly badge',
      'Valid student ID required',
    ],
    cta: 'REGISTER ON COMMUDLE',
  },
  {
    name: 'Priority Pass',
    price: '₹149',
    highlight: true,
    perks: [
      'All Student Pass benefits',
      'Front-row priority seating',
      'Fast-track queue entry',
      'Guaranteed confirmed seat',
    ],
    cta: 'BOOK ON COMMUDLE',
  },
  {
    name: 'Pro / Alumni Pass',
    price: '₹299',
    highlight: false,
    perks: [
      'For non-student attendees & alumni',
      'Full-day access to all tracks',
      'Networking & expo access',
    ],
    cta: 'BOOK ON COMMUDLE',
  },
];

const COMMUDLE_URL = 'https://www.commudle.com/communities/aws-student-builder-group-piet';

export default function Tickets() {
  return (
    <section className="section" id="tickets">
      <div className="wrap">
        <div className="section-tag">07 · REGISTRATION</div>
        <div className="section-head">
          <h2>Get Your Ticket</h2>
          <p>Reserve your seat early on Commudle with instant pass confirmation.</p>
        </div>
        <div className="grid-3">
          {TICKETS.map(({ name, price, highlight, perks, cta }) => (
            <div className={`ticket-card${highlight ? ' highlight' : ''}`} key={name}>
              <h3>{name}</h3>
              <div className="ticket-price">{price}</div>
              <ul>
                {perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <a
                href={COMMUDLE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-hero-primary"
                style={{ textAlign: 'center', display: 'block' }}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
