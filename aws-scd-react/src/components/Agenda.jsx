import { useEffect, useRef, useState } from 'react';

const AGENDA = [
  {
    num: '01',
    time: '09:00 - 10:00',
    tag: 'HANGAR DECK',
    tagColor: '#EF4444',
    title: 'REGISTRATION & BREAKFAST',
    subTag: '[TAKEOFF PREP]',
    desc: 'Check-in, attendee networking, welcome kits, and sponsor booths.',
  },
  {
    num: '02',
    time: '10:00 - 10:15',
    tag: 'LIFT OFF',
    tagColor: '#3B82F6',
    title: 'OPENING CEREMONY',
    desc: 'Event inauguration & welcoming Haryana\'s student cloud community.',
  },
  {
    num: '03',
    time: '10:15 - 10:25',
    tag: 'COCKPIT BRIEF',
    tagColor: '#EAB308',
    title: 'WELCOME NOTE',
    desc: 'AWS Student Builder Group PIET team introduction and mission.',
  },
  {
    num: '04',
    time: '10:25 - 10:45',
    tag: 'SUPERSONIC',
    tagColor: '#22C55E',
    title: 'COMMUNITY KEYNOTE',
    desc: 'Community growth, cloud career opportunities, and AWS certifications.',
  },
  {
    num: '05',
    time: '10:45 - 13:00',
    tag: 'MACH 1 TRACKS',
    tagColor: '#00F0FF',
    title: 'PARALLEL TRACK TALKS',
    desc: 'Cloud Foundations, GenAI, DevOps, and IaC deep-dive sessions.',
  },
  {
    num: '06',
    time: '13:00 - 14:00',
    tag: 'MID-AIR REFUEL',
    tagColor: '#A855F7',
    title: 'LUNCH & EXPO BREAK',
    desc: 'Sponsor booths, catering lunch, and mentor networking discussions.',
  },
  {
    num: '07',
    time: '14:00 - 16:30',
    tag: 'COMBAT LABS',
    tagColor: '#F97316',
    title: 'HANDS-ON LABS & SHOWCASE',
    desc: 'Guided live lab sessions and student project showcase demos.',
  },
  {
    num: '08',
    time: '16:30 - 17:15',
    tag: 'DEBRIEFING',
    tagColor: '#EC4899',
    title: 'CAREER PANEL',
    desc: 'Industry Q&A on cloud hiring roadmaps and AWS certification paths.',
  },
  {
    num: '09',
    time: '17:15 - 17:45',
    tag: 'TOUCHDOWN',
    tagColor: '#EAB308',
    title: 'CLOSING & GIVEAWAYS',
    desc: 'Group photo, swag distribution, and certificate distribution.',
  },
];

export default function Agenda() {
  const pinWrapperRef = useRef(null);
  const trackRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!pinWrapperRef.current || !trackRef.current) return;

      const wrapper = pinWrapperRef.current;
      const track = trackRef.current;

      const rect = wrapper.getBoundingClientRect();
      const wrapperHeight = wrapper.offsetHeight;
      const viewportHeight = window.innerHeight;

      // Distance available to scroll through
      const totalScrollableDistance = wrapperHeight - viewportHeight;

      if (totalScrollableDistance <= 0) return;

      // Calculate how far we've scrolled into the pin container
      const scrolled = -rect.top;
      const progress = Math.min(1, Math.max(0, scrolled / totalScrollableDistance));

      // Calculate maximum horizontal distance track needs to move
      const maxTrackMove = track.scrollWidth - window.innerWidth + 80;
      const targetTranslate = progress * Math.max(0, maxTrackMove);

      setTranslateX(targetTranslate);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <div className="agenda-pin-wrapper" ref={pinWrapperRef} id="agenda">
      <section className="agenda-sticky-container">
        <div className="wrap" style={{ zIndex: 10, position: 'relative' }}>
          <div className="section-tag">04 · SCHEDULE</div>
          <div className="section-head" style={{ marginBottom: 0 }}>
            <h2>EVENT AGENDA</h2>
            <p>Scroll down vertically to walk through the complete event schedule timeline!</p>
          </div>
        </div>

        {/* PINNED HORIZONTAL TRACK ANIMATED ON VERTICAL PAGE SCROLL */}
        <div className="agenda-horizontal-viewport">
          <div
            className="agenda-horizontal-track"
            ref={trackRef}
            style={{
              transform: `translateX(-${translateX}px)`,
              transition: 'transform 0.15s cubic-bezier(0.1, 0.5, 0.1, 1)',
            }}
          >
            {/* Horizontal center timeline line */}
            <div className="agenda-timeline-line" />

            {/* Cards */}
            {AGENDA.map((item, index) => {
              const isTop = index % 2 === 1;
              return (
                <div
                  className={`agenda-card-wrapper ${isTop ? 'position-top' : 'position-bottom'}`}
                  key={item.num}
                >
                  {/* Node dot on line */}
                  <div className="agenda-node-dot" />

                  {/* Card Box */}
                  <div className="agenda-horizontal-card">
                    <div className="agenda-card-watermark">{item.num}</div>
                    <div className="agenda-card-header">
                      <span className="agenda-time-text">{item.time}</span>
                      <span
                        className="agenda-tag-badge"
                        style={{
                          backgroundColor: `${item.tagColor}22`,
                          color: item.tagColor,
                          borderColor: item.tagColor,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="agenda-card-title">
                      {item.title} {item.subTag && <span className="agenda-subtag">{item.subTag}</span>}
                    </h3>
                    <p className="agenda-card-desc">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
