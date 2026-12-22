import { BOOKING, bookingHref } from '../config/site';

const COPY = {
  article: {
    title: 'Want this read against your own chart?',
    text: 'A general guide can only describe a placement. In a reading I look at your houses, lords, dasha and current transits together, and answer the question you came with.',
  },
  service: {
    title: 'Ready to book?',
    text: 'Share your name, birth date, time and place. Your booking goes to WhatsApp and the reading starts there.',
  },
  sidebar: {
    title: 'Private chart reading',
    text: 'One-to-one readings, 30 to 45 minutes live.',
  },
};

export default function BookingCta({ variant = 'article', campaign = 'article', content }) {
  const copy = COPY[variant] || COPY.article;
  return (
    <aside className={`booking booking--${variant}`} aria-label="Consultation">
      <p className="booking__title">{copy.title}</p>
      <p className="booking__text">{copy.text}</p>
      <a className="btn btn--gold" href={bookingHref(campaign, content)} rel="noopener">
        {BOOKING.label}
      </a>
      {variant !== 'sidebar' && (
        <p className="booking__note">
          <a href={`${BOOKING.url}/astrology/`} rel="noopener">Readings and fees</a>, <a href={`${BOOKING.url}/tools/`} rel="noopener">free tools</a>
        </p>
      )}
    </aside>
  );
}
