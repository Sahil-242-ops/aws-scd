import { useState } from 'react';

const FAQS = [
  {
    q: 'Who can attend AWS Student Community Day Panipat?',
    a: 'Any student from undergraduate, postgraduate, or diploma programs across any branch with an interest in cloud tech.',
  },
  {
    q: 'Is registration free?',
    a: 'Yes, the Student Pass is 100% free. Paid passes offer priority seating and fast-track check-in.',
  },
  {
    q: 'How does ticketing work on Commudle?',
    a: 'When you click Buy Ticket, you are redirected to the official Commudle event page where you complete registration, get instant confirmation, and receive your badge for entry.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-question" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {q}
        <span className="faq-icon">{open ? '–' : '+'}</span>
      </button>
      {open && <p className="faq-answer">{a}</p>}
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="section-tag">11 · FREQUENTLY ASKED QUESTIONS</div>
        <div className="section-head">
          <h2>Frequently Asked Questions</h2>
        </div>
        {FAQS.map(({ q, a }) => (
          <FAQItem key={q} q={q} a={a} />
        ))}
      </div>
    </section>
  );
}
