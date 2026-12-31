export default function LinkButton({ label, url }) {
  return url
    ? <a className="btn" href={url} target="_blank" rel="noopener noreferrer">{label}</a>
    : <span className="btn off">{label} coming soon</span>;
}
