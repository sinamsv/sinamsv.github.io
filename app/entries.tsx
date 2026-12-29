import type { Entry } from "../lib/content";

/** Renders a list of projects or articles, with an empty state. */
export function Entries({ items }: { items: Entry[] }) {
  if (items.length === 0) return <p className="muted">Nothing published yet.</p>;
  return (
    <ul className="entries">
      {items.map((e) => (
        <li key={e.title}>
          <h3>{e.href ? <a href={e.href}>{e.title}</a> : e.title}</h3>
          <p className="muted">{e.summary}</p>
        </li>
      ))}
    </ul>
  );
}
