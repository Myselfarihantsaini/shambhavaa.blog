import JsonLd from '../components/JsonLd';
import Newsletter from '../components/Newsletter';
import AdSlot from '../components/AdSlot';
import TodayCard from '../components/TodayCard';
import { getArticles } from '../lib/posts';
import { TOPICS, PLANET_ORDER, RASHIS, topicLabel } from '../data/topics';
import { SITE, MAIN, BOOKING, bookingHref } from '../config/site';
import { itemListSchema, personSchema } from '../lib/seo';
import { formatDate } from '../lib/format';

export const metadata = {
  title: { absolute: `${SITE.name} Journal: Vedic astrology guides by Arihant Saini` },
  description: SITE.description,
  alternates: { canonical: `${SITE.url}/` },
};

export default function Home() {
  const articles = getArticles();
  const latest = articles.slice(0, 8);
  const counts = articles.reduce((acc, p) => ({ ...acc, [p.category]: (acc[p.category] || 0) + 1 }), {});
  const planets = PLANET_ORDER.filter((p) => counts[p]);
  const methods = ['house-lords', 'mahadasha', 'divisional-charts', 'birth-chart', 'resources'].filter((t) => counts[t]);

  return (
    <>
      <JsonLd data={[personSchema, itemListSchema('Latest articles on Shambhavaa', articles.slice(0, 10))]} />

      <section className="intro">
        <div className="wrap">
          <h1>Vedic astrology, explained in plain words.</h1>
          <p>
            Planets in the houses, dasha timing and yearly forecasts, written so you can read your own chart.
            Every article is by Arihant Saini.
          </p>
          <div className="intro__actions">
            <a className="btn btn--gold" href="/articles/">Read the articles</a>
            <a href={`${BOOKING.url}/tools/`} rel="noopener">Free kundli tools</a>
            <a href={bookingHref()} rel="noopener">{BOOKING.label}</a>
          </div>
        </div>
      </section>

      <div className="wrap">
        <TodayCard />

        <section className="section" aria-labelledby="latest-title">
          <div className="section__head">
            <h2 id="latest-title">New articles</h2>
            <a href="/articles/">All {articles.length} articles</a>
          </div>
          <ul className="lines">
            {latest.map((p) => (
              <li key={p.url}>
                <div>
                  <p className="kicker"><a href={`/${p.category}/`}>{topicLabel(p.category)}</a></p>
                  <h3><a href={p.url}>{p.title}</a></h3>
                  {p.excerpt && <p>{p.excerpt}</p>}
                </div>
                <p className="meta">
                  {p.date && <time dateTime={p.date}>{formatDate(p.date, { day: 'numeric', month: 'short', year: 'numeric' })}</time>}
                  <br />{p.readingTime} min read
                </p>
              </li>
            ))}
          </ul>
        </section>

        <AdSlot name="listing" />

        <section className="section" aria-labelledby="topics-title">
          <div className="section__head">
            <h2 id="topics-title">Read by topic</h2>
            <a href="/planets/">All planet guides</a>
          </div>
          <ul className="topics">
            {[...planets, ...methods].map((t) => (
              <li key={t}>
                <a href={`/${t}/`}>
                  {TOPICS[t].label}
                  <span>{counts[t]} {counts[t] === 1 ? 'article' : 'articles'}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="section" aria-labelledby="rashi-title">
          <div className="section__head">
            <h2 id="rashi-title">2027 forecast by Moon sign</h2>
            <a href="https://shambhavaa.com/horoscope-2027/">All 12 signs</a>
          </div>
          <p className="section__intro">Read your Moon sign. The pages open on shambhavaa.com. The older ones are here: <a href="/horoscopes/">2026 forecasts</a>.</p>
          <ul className="rashis">
            {RASHIS.map((r) => (
              <li key={r.en}>
                <a href={r.url}>
                  <span className="rashi__deva" lang="hi">{r.deva}</span>
                  <span className="rashi__en">{r.en}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="also" aria-labelledby="also-title">
        <div className="wrap also__grid">
          <div>
            <p className="kicker kicker--gold">On {BOOKING.host}</p>
            <h2 id="also-title">Readings, free tools and classes</h2>
            <p>
              This journal is for reading. Readings are booked on the main site, where the free tools and the
              astrology course also live.
            </p>
            <a className="btn btn--gold" href={bookingHref()} rel="noopener">{BOOKING.label}</a>
          </div>
          <ul className="also__list">
            {MAIN.map((m) => (
              <li key={m.href}>
                <a href={m.href} rel="noopener">{m.label}<span>{m.note}</span></a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap">
        <Newsletter />
      </div>
    </>
  );
}
