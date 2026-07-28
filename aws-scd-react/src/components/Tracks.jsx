const TRACKS = [
  { num: 'TRACK 01', title: 'Cloud Foundations', desc: 'Core AWS services, free-tier setups, and account security essentials.' },
  { num: 'TRACK 02', title: 'GenAI on AWS', desc: 'Amazon Bedrock, SageMaker models, and LLM integrations in projects.' },
  { num: 'TRACK 03', title: 'DevOps & IaC', desc: 'Containers, CI/CD pipelines, and infrastructure deployment live demos.' },
  { num: 'TRACK 04', title: 'Hands-on Labs', desc: 'Bring your laptop to build along with AWS Community Builders on site.' },
  { num: 'TRACK 05', title: 'Career & Certs', desc: 'AWS certification roadmap and recruiter insights for landing cloud roles.' },
  { num: 'TRACK 06', title: 'Student Showcase', desc: 'Campus teams present live cloud applications built on AWS.' },
];

export default function Tracks() {
  return (
    <section className="section" id="tracks">
      <div className="wrap">
        <div className="section-tag">03 · TRACKS</div>
        <div className="section-head">
          <h2>Session Lineup</h2>
          <p>Choose from 6 parallel learning tracks tailored for all experience levels.</p>
        </div>
        <div className="grid-3">
          {TRACKS.map(({ num, title, desc }) => (
            <div className="feature-card" key={num}>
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
