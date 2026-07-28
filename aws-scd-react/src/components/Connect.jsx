const SOCIALS = [
  {
    icon: 'https://cdn.simpleicons.org/gmail/FFFFFF',
    name: 'Email',
    desc: 'Get in touch with us',
    label: 'Send email',
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=aws-sbg@piet.co.in',
    color: '#EA4335',
    glowColor: 'rgba(234, 67, 53, 0.4)',
  },
  {
    icon: 'https://cdn.simpleicons.org/whatsapp/FFFFFF',
    name: 'WhatsApp',
    desc: 'Quick updates & discussions',
    label: 'Join group',
    href: 'https://chat.whatsapp.com/EmUhEaFVULDGS1MittXxKt',
    color: '#25D366',
    glowColor: 'rgba(37, 211, 102, 0.4)',
  },
  {
    icon: '/images.png',
    name: 'LinkedIn',
    desc: 'Professional network',
    label: 'Connect',
    href: 'https://www.linkedin.com/company/aws-student-builder-group-piet/',
    color: '#0A66C2',
    glowColor: 'rgba(10, 102, 194, 0.4)',
    imgFull: true,
  },
  {
    icon: 'https://cdn.simpleicons.org/instagram/FFFFFF',
    name: 'Instagram',
    desc: 'Visual updates & highlights',
    label: 'Follow us',
    href: 'https://www.instagram.com/aws_sbg_piet?igsh=MThwN2ZnMDNqOWZicg==',
    color: '#E4405F',
    glowColor: 'rgba(228, 64, 95, 0.4)',
  },
  {
    icon: 'https://cdn.simpleicons.org/meetup/FFFFFF',
    name: 'Meetup',
    desc: 'Join our local events',
    label: 'Join group',
    href: 'https://www.meetup.com/aws-sbg-at-panipat-institute-of-engineering-and-tech',
    color: '#ED1C40',
    glowColor: 'rgba(237, 28, 64, 0.4)',
  },
  {
    icon: '/commudle-logo192.png',
    name: 'Commudle',
    desc: 'Indian dev community',
    label: 'Join community',
    href: 'https://www.commudle.com/communities/aws-student-builder-group-piet',
    color: '#5C2D91',
    glowColor: 'rgba(92, 45, 145, 0.4)',
    imgFull: true,
  },
];

export default function Connect() {
  return (
    <section className="section" id="connect">
      <div className="wrap">
        <div className="section-tag">09 · COMMUNITY</div>
        <div className="section-head">
          <h2>Connect With Us</h2>
          <p>Join our vibrant community across official platforms and stay updated with the latest in cloud technology.</p>
        </div>

        <div className="connect-grid-6">
          {SOCIALS.map(({ icon, name, desc, label, href, color, glowColor, imgFull }) => (
            <a
              key={name}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              className="connect-card glow-card"
              style={{ '--glow-color': glowColor }}
            >
              <div className="connect-icon" style={{ background: color, boxShadow: `0 0 16px ${glowColor}` }}>
                <img
                  src={icon}
                  alt={`${name} logo`}
                  style={{
                    width: imgFull ? '32px' : '26px',
                    height: imgFull ? '32px' : '26px',
                    objectFit: 'contain',
                    borderRadius: imgFull ? '4px' : '0',
                  }}
                />
              </div>
              <div className="connect-name">{name}</div>
              <div className="connect-desc">{desc}</div>
              <div className="connect-cta">
                {label} <span className="connect-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
