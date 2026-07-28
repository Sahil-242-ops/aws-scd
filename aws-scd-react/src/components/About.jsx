const STATS = [
  { num: '500+', title: 'Student Target', desc: 'Attracting campus cloud clubs and tech students from over 25+ colleges.' },
  { num: '6',    title: 'Technical Tracks', desc: 'Cloud Foundations, GenAI, DevOps, IaC, Labs, and Career Guidance.' },
  { num: '100%', title: 'Hands-on Focus', desc: 'Live lab sessions, student showcases, and real practitioner mentorship.' },
  { num: 'FREE', title: 'Student Pass', desc: 'Free entry pass for verified students with Credly badge & certificate.' },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <div className="section-tag">01 · OVERVIEW</div>
        <div className="section-head">
          <h2>Why Attend Community Day</h2>
          <p>Organised by student leaders across Panipat and Haryana for builders curious about cloud engineering.</p>
        </div>
        <div className="grid-4">
          {STATS.map(({ num, title, desc }) => (
            <div className="feature-card" key={title}>
              <div className="num">{num}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
