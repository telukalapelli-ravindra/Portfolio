import styles from './BulletText.module.css';

const BULLET_SPLIT_RE = /(?:\r?\n|(?=-\s*>)|(?=[•▪▸]))/;
const LEADING_MARKER_RE = /^\s*(?:-\s*>|[•▪▸]|[-*](?=\s)|\d+[.)](?=\s))\s*/;
const HAS_LIST_SYNTAX_RE = /(?:^\s*(?:-\s*>|[•▪▸]|[-*]\s+|\d+[.)]\s+)|-\s*>|[•▪▸]|\r?\n)/;

export function parseBulletLines(text) {
  if (!text || typeof text !== 'string') return [];
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (!HAS_LIST_SYNTAX_RE.test(trimmed)) return [trimmed];

  const items = trimmed
    .split(BULLET_SPLIT_RE)
    .map((line) => line.replace(LEADING_MARKER_RE, '').trim())
    .filter(Boolean);

  return items;
}

export default function BulletText({ text, className = '', listClassName = '', maxItems }) {
  if (!text || typeof text !== 'string' || !text.trim()) return null;

  const isBulletList = HAS_LIST_SYNTAX_RE.test(text.trim());
  const items = parseBulletLines(text);

  if (!isBulletList || items.length === 0) {
    return <p className={className}>{text}</p>;
  }

  const visibleItems = typeof maxItems === 'number' ? items.slice(0, maxItems) : items;

  return (
    <ul className={`${styles.bulletList} ${listClassName} ${className}`.trim()}>
      {visibleItems.map((item, idx) => (
        <li key={idx} className={styles.bulletItem}>
          {item}
        </li>
      ))}
    </ul>
  );
}
