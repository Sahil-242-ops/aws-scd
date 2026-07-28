const UPCOMING = [
  {
    tag: 'Flagship Event',
    title: 'AWS Student Community Day Panipat 2026',
    desc: 'The largest student-led cloud event in Haryana — featuring keynote sessions, hands-on labs, and networking with AWS Heroes.',
    date: 'Sep 2, 2026',
    duration: 'Full-day in-person',
    mode: 'PIET Campus, Panipat',
    highlights: [
      '6 parallel learning tracks',
      'AWS Heroes & industry speakers',
      'Hands-on lab sessions',
      'Credly badge + certificate',
    ],
    cta: 'REGISTER NOW',
    link: 'https://www.commudle.com/communities/aws-student-builder-group-piet',
  },
];

const PAST = [
  {
    tag: 'Telangana',
    date: 'Jun 10, 2026',
    title: 'AWS Student Community Day 2026',
    location: 'AWS SBG MJCET (Telangana)',
    desc: 'Dedicated tracks for AI, DevOps, hands-on build sessions, and FAANG-ready skill development.',
  },
  {
    tag: 'Delhi-NCR',
    date: 'Mar 27, 2026',
    title: 'AWS Cloud Club SCD Delhi-NCR',
    location: 'Sharda University',
    desc: 'Focused on interactive labs, skill development with AWS tools, and cloud career exposure.',
  },
  {
    tag: 'Colombia',
    date: 'Sep 13, 2025',
    title: 'AWS Student Community Day Colombia',
    location: 'EAFIT',
    desc: 'Featured sessions on Generative AI security, prompt engineering, and transitioning to a Cloud Engineer.',
  },
];

export default function Events() {
  return (
    <section className="section" id="events">
      <div className="wrap">
        <div className="section-tag">08 · EVENTS &amp; ACTIVITIES</div>
        <div className="section-head">
          <h2>Events &amp; Activities</h2>
          <p>Join our regular workshops, seminars, and hands-on sessions to enhance your cloud computing skills.</p>
        </div>

        {/* Upcoming */}
        <div className="events-upcoming-label">
          <span>📅</span> Upcoming Events
        </div>

        {UPCOMING.map((ev) => (
          <div className="event-featured-card" key={ev.title}>
            <div className="event-featured-top" />
            <div className="event-featured-body">
              <div className="event-featured-left">
                <div className="event-tag-row">
                  <span className="event-tag">{ev.tag}</span>
                </div>
                <h3 className="event-featured-title">{ev.title}</h3>
                <p className="event-featured-desc">{ev.desc}</p>
                <div className="event-meta-row">
                  <span>📅 {ev.date}</span>
                  <span>⏱ {ev.duration}</span>
                  <span>📍 {ev.mode}</span>
                </div>
                <div className="event-highlights">
                  <strong>Programme Highlights:</strong>
                  <ul>
                    {ev.highlights.map((h) => <li key={h}>{h}</li>)}
                  </ul>
                </div>
              </div>
              <div className="event-featured-right">
                <a href={ev.link} target="_blank" rel="noreferrer" className="btn-hero-primary">
                  {ev.cta} →
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Past */}
        <div className="events-upcoming-label" style={{ marginTop: '48px' }}>
          <span>🏆</span> Past AWS Community Events
        </div>

        <div className="grid-3">
          {PAST.map((ev) => (
            <div className="event-past-card glow-card" key={ev.title}>
              <div className="event-past-header">
                <span className="event-tag">{ev.tag}</span>
                <span className="event-past-date">📅 {ev.date}</span>
              </div>
              <h4 className="event-past-title">{ev.title}</h4>
              <div className="event-past-participants" style={{ marginBottom: '6px' }}>
                📍 {ev.location}
              </div>
              <p className="event-past-desc">{ev.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
