'use client';

import { useEffect, useState } from 'react';
import { bookingHref, WHATSAPP } from '../config/site';
import { askUrl } from '../lib/ask';

const KEY = 'shambhavaa-askbar-closed';

// Slim bar at the bottom of the screen on phones (the stylesheet shows it at 760 px and under only).
// It stays hidden until the page is scrolled 600 px, whenever the ask box has come into view or is above it,
// and for as long as the cookie banner (CookieConsent renders <section class="consent">) is on screen.
// Once closed it stays closed for the visit.
export default function AskBar() {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  const [href, setHref] = useState(`https://wa.me/${WHATSAPP.number}`);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(KEY) === '1') {
        setClosed(true);
        return undefined;
      }
    } catch {
      /* storage blocked: the bar can still be closed for this page view */
    }
    setHref(askUrl(''));

    let frame = 0;
    const check = () => {
      frame = 0;
      const ask = document.getElementById('ask');
      const askReached = ask ? ask.getBoundingClientRect().top < window.innerHeight : false;
      const consentOpen = Boolean(document.querySelector('.consent'));
      setShow(window.scrollY >= 600 && !askReached && !consentOpen);
    };
    const queue = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    // The cookie banner is added and removed by React, so watch the page for it.
    const watcher = new MutationObserver(queue);
    watcher.observe(document.body, { childList: true, subtree: true });
    queue();
    return () => {
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      watcher.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function close() {
    setClosed(true);
    try {
      window.sessionStorage.setItem(KEY, '1');
    } catch {
      /* storage blocked: closed for this page view only */
    }
  }

  return (
    <aside className="askbar" aria-label="Ask a question" hidden={closed || !show}>
      <a
        className="btn btn--gold"
        href={href}
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          e.currentTarget.href = askUrl('');
        }}
      >
        Ask on WhatsApp
      </a>
      <a className="askbar__book" href={bookingHref()} rel="noopener">Book</a>
      <button type="button" className="askbar__close" aria-label="Hide this bar" onClick={close}>×</button>
    </aside>
  );
}
