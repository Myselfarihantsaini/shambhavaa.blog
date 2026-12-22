'use client';

import { useRef, useState } from 'react';
import { bookingHref } from '../config/site';
import { askUrl } from '../lib/ask';

// The question box above the footer on every page. The question opens in WhatsApp, ready to send.
// It is read from the box at the moment of the click: nothing typed is stored or sent anywhere else.
export default function AskBox() {
  const box = useRef(null);
  const [sent, setSent] = useState('');

  function ask() {
    const url = askUrl(box.current ? box.current.value : '');
    setSent(url);
    window.open(url, '_blank', 'noopener');
  }

  return (
    <section id="ask" className="ask" aria-labelledby="ask-title">
      <div className="wrap ask__grid">
        <div>
          <h2 id="ask-title">What do you want to know?</h2>
          <p className="ask__lede">
            Type your question. It opens in WhatsApp, ready to send. I will tell you which reading answers it and
            what it costs. You pay only if you book.
          </p>
        </div>
        <div>
          <label htmlFor="ask-question">Your question</label>
          <textarea
            id="ask-question"
            ref={box}
            rows={3}
            maxLength={400}
            placeholder="For example: When will I get married?"
          />
          <div className="ask__actions">
            <button type="button" className="btn btn--ink" onClick={ask}>Ask on WhatsApp</button>
            <a href={bookingHref()} rel="noopener">Or book a reading</a>
          </div>
          <p className="ask__fallback" aria-live="polite">
            {sent && (
              <>
                If WhatsApp did not open, <a href={sent} target="_blank" rel="noopener">open it here</a>.
              </>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
