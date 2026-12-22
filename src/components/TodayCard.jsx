'use client';

import { useEffect } from 'react';
import { BOOKING } from '../config/site';

// "How will your day be?": the same daily reading as on shambhavaa.com. The script works the day out in the browser
// from where the Moon is, so nothing is uploaded each day. The script file is built by the main site (js/today-bundle.js).
export default function TodayCard() {
  useEffect(() => {
    const s = document.createElement('script');
    s.src = '/js/today.js';
    s.defer = true;
    document.body.appendChild(s);
    return () => s.remove();
  }, []);
  return (
    <section className="section today" aria-labelledby="today-title">
      <div className="section__head">
        <h2 id="today-title">How will your day be?</h2>
        <a href={`${BOOKING.url}/today/`} rel="noopener">Today’s full reading</a>
      </div>
      <p className="today__lede">Pick your Moon sign. The answer comes from where the Moon is today, counted from your sign, and it changes by itself every day.</p>
      <div
        id="today"
        data-mode="mini"
        data-more={`${BOOKING.url}/today/`}
        data-find={`${BOOKING.url}/tools/moon-sign-nakshatra/`}
        data-share={`${BOOKING.url}/today/`}
        suppressHydrationWarning
      />
    </section>
  );
}
