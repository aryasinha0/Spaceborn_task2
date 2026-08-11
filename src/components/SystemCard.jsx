import Link from "next/link";

export default function SystemCard({ department }) {
  return (
    <Link
      href={`/departments/${department.id}`}
      className="system-card"
    >
      <div className={`system-icon ${department.color}`}>
        {department.name.charAt(0)}
      </div>

      <div className="system-card-content">
        <h3>{department.name}</h3>

        <span className="system-code">
          {department.code}
        </span>

        <p>
          {department.documentCount} Documents
        </p>

        <small>
          Updated {department.updated}
        </small>
      </div>

      <span className="card-arrow">→</span>
    </Link>
  );
}