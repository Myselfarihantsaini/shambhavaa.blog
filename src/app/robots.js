import { SITE } from '../config/site';

export const dynamic = 'force-static';

// AI search and assistant crawlers, named one by one so each sees a rule written for it.
// They get the same access as everyone else: the whole journal, except the admin and search pages.
const AI_CRAWLERS = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'DuckAssistBot',
  'MistralAI-User',
  'Amazonbot',
  'CCBot',
  'Bingbot',
];

export default function robots() {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin/', '/search/'] },
      { userAgent: AI_CRAWLERS, allow: '/', disallow: ['/admin/', '/search/'] },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
