import Link from "next/link";

export default function DocumentRow({ document }) {
  const statusClass = document.status
    .toLowerCase()
    .replace(" ", "-");

  return (
    <Link
      href={`/documents/${document.id}`}
      className="document-row"
    >
      <div className={`document-type-icon ${statusClass}`}>
        ▤
      </div>

      <div className="document-main">
        <strong>{document.title}</strong>

        <span>
          {document.department} · {document.type}
        </span>
      </div>

      <div className="document-version">
        {document.version}
      </div>

      <div className={`document-status ${statusClass}`}>
        {document.status}
      </div>

      <div className="document-date">
        {document.updated}
      </div>

      <div className="document-arrow">→</div>
    </Link>
  );
}