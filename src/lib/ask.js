import { WHATSAPP } from '../config/site';

// Builds the WhatsApp link used by the ask box and the phone bar.
// The question goes straight into the link. Nothing is stored and nothing is sent anywhere else.

/** The page's main heading on one line, at most 80 characters. Browser only. */
function pageName() {
  const h1 = document.querySelector('h1');
  const text = (h1 ? h1.textContent : document.title) || '';
  return text.replace(/\s+/g, ' ').trim().slice(0, 80).trim();
}

/** A wa.me link with the message already written. Call it in the browser, at the moment of the click. */
export function askUrl(question = '') {
  const q = String(question).trim().slice(0, 400);
  const lines = q
    ? ['Namaste Arihant, I have a question.', '', q, '']
    : ['Namaste Arihant, I have a question about my chart.', ''];
  const page = pageName();
  lines.push(`(Sent from: ${page ? `${page}, ` : ''}shambhavaa.blog)`);
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(lines.join('\n'))}`;
}
