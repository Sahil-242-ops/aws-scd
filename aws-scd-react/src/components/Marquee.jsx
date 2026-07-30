import './Marquee.css';

const LOGO_ITEMS = [
  { name: 'AWS', src: '/Amazon_Web_Services_Logo.svg.webp' },
  { name: 'Blue Banner', src: '/Blue Banner.png' },
  { name: 'Partner', src: '/images.jpg' },
];

export default function Marquee() {
  return (
    <div className="marquee-container" aria-label="Partner Logos Ticker">
      <div className="marquee-track">
        {[...LOGO_ITEMS, ...LOGO_ITEMS, ...LOGO_ITEMS, ...LOGO_ITEMS, ...LOGO_ITEMS].map((item, idx) => (
          <div className="marquee-item" key={idx}>
            <div className="marquee-logo-brand">
              <img src={item.src} alt={item.name} className="marquee-img-icon" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
