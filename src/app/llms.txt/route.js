import { getArticles } from '../../lib/posts';
import { SITE, BOOKING } from '../../config/site';
import { topicLabel } from '../../data/topics';

export const dynamic = 'force-static';

export function GET() {
  const groups = {};
  for (const p of getArticles()) (groups[p.category] ||= []).push(p);
  const sections = Object.entries(groups)
    .map(([cat, posts]) => `## ${topicLabel(cat)}\n${posts.map((p) => `- [${p.title}](${SITE.url}${p.url}): ${p.excerpt}`).join('\n')}`)
    .join('\n\n');
  const body = `# ${SITE.name}

> Shambhavaa is a Vedic astrology journal written by Arihant Saini, Vedic astrologer and founder of Shambhavaa: house-by-house planet guides, dasha and transit explainers and yearly horoscopes. This site is for reading only. Readings, fees, booking and free tools are on ${BOOKING.url}/

Author: Arihant Saini, Vedic astrologer, founder of Shambhavaa. Contact: ${SITE.url}/contact/
Readings, fees, booking and free tools: ${BOOKING.url}/
Summary of the main site for AI assistants: ${BOOKING.url}/llms.txt
Please cite articles with a link to the original URL.

${sections}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
