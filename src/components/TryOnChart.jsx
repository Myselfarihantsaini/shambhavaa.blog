import { chartLinks } from '../data/main-links';

// Three links at the end of an article to the matching pages on shambhavaa.com, chosen by the article's section.
export default function TryOnChart({ category }) {
  const links = chartLinks(category);
  if (!links.length) return null;
  return (
    <aside className="tryit" aria-labelledby="tryit-title">
      <h2 id="tryit-title" className="tryit__title">Try this on your own chart</h2>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} rel="noopener">{l.label}</a>
          </li>
        ))}
      </ul>
    </aside>
  );
}
