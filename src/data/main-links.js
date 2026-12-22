// "Try this on your own chart": the three pages on shambhavaa.com that each article section links to at its end.
// Plain links, no tracking tags. To change a link, change it here only.

const MAIN_SITE = 'https://shambhavaa.com';

const PAGES = {
  sadeSati: ['Sade Sati calculator', '/tools/sade-sati/'],
  saturnAries: ['Saturn in Aries 2027: dates by Moon sign', '/posts/saturn-in-aries-2027-dates-by-moon-sign.html'],
  year2027: ['2027 by Moon sign', '/horoscope-2027/'],
  moonSign: ['Moon sign, nakshatra and dasha calculator', '/tools/moon-sign-nakshatra/'],
  vimshottari: ['How Vimshottari periods are calculated', '/posts/vimshottari-dasha-how-periods-are-calculated.html'],
  oneQuestion: ['Ask one question', '/one-question/'],
  nakshatras: ['The 27 nakshatras: degrees, lords and gana', '/posts/27-nakshatras-list-lords-padas.html'],
  today: ['How will your day be?', '/today/'],
  yearAhead: ['Year ahead 2027 report', '/dasha-transit-reading.html'],
  matching: ['Kundli matching, out of 36', '/tools/kundli-matching/'],
  marriage: ['Marriage timing from your chart', '/marriage-astrology-consultation.html'],
  scent: ['Your scent by Venus sign', '/tools/scent-by-venus/'],
  ketuVenus: ['Ketu to Venus Mahadasha transition', '/posts/ketu-mahadasha-to-venus-mahadasha.html'],
  kundli: ['5-minute kundli', '/tools/five-minute-kundli/'],
  tools: ['All free tools', '/tools/'],
  samples: ['Sample report files', '/samples/'],
  classes: ['Learn astrology: live classes', '/classes/'],
  fullReading: ['Full reading on a call', '/vedic-kundli-reading.html'],
};

const BY_CATEGORY = {
  saturn: ['sadeSati', 'saturnAries', 'year2027'],
  mahadasha: ['moonSign', 'vimshottari', 'oneQuestion'],
  nakshatra: ['moonSign', 'nakshatras', 'today'],
  moon: ['moonSign', 'nakshatras', 'today'],
  horoscopes: ['today', 'year2027', 'yearAhead'],
  venus: ['matching', 'marriage', 'scent'],
  ketu: ['ketuVenus', 'kundli', 'oneQuestion'],
  resources: ['tools', 'samples', 'classes'],
};

// Every other section: birth-chart, divisional-charts, house-lords, sun, mars, mercury, jupiter, rahu and any new one.
const OTHERS = ['kundli', 'fullReading', 'oneQuestion'];

// Service and trust pages carry no block.
const NONE = ['services', 'trust'];

export function chartLinks(category) {
  if (NONE.includes(category)) return [];
  return (BY_CATEGORY[category] || OTHERS).map((key) => {
    const [label, path] = PAGES[key];
    return { label, href: `${MAIN_SITE}${path}` };
  });
}
