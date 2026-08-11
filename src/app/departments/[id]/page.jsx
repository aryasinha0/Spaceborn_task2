"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ProtectedShell from "@/components/ProtectedShell";
import SystemCard from "@/components/SystemCard";
import DocumentRow from "@/components/DocumentRow";
import {
  departments,
  documents
} from "@/lib/data";

export default function DepartmentDetailsPage() {
  const params = useParams();

  const department = departments.find(
    (item) => item.id === params.id
  );

  if (!department) {
    return (
      <ProtectedShell>
        <div className="page-container">
          <div className="empty-state large">
            <h2>Department not found</h2>

            <Link
              href="/departments"
              className="primary-button"
            >
              Back to Departments
            </Link>
          </div>
        </div>
      </ProtectedShell>
    );
  }

  const departmentDocuments = documents.filter(
    (document) =>
      document.departmentId === department.id
  );

  return (
    <ProtectedShell>
      <div className="page-container">
        <Link
          href="/departments"
          className="back-link"
        >
          ← Back to Departments
        </Link>

        <header className="detail-header department-detail-header">
          <div className="department-detail-icon">
            {department.name.charAt(0)}
          </div>

          <div>
            <div className="breadcrumb">
              DEPARTMENT / {department.code}
            </div>

            <h1>{department.name}</h1>

            <p>{department.description}</p>
          </div>
        </header>

        <section className="department-meta-grid">
          <div className="info-card">
            <span>Documents</span>
            <strong>{department.documentCount}</strong>
          </div>

          <div className="info-card">
            <span>Department Code</span>
            <strong>{department.code}</strong>
          </div>

          <div className="info-card">
            <span>Department Lead</span>
            <strong>{department.lead}</strong>
          </div>

          <div className="info-card">
            <span>Last Updated</span>
            <strong>{department.updated}</strong>
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Department Documents</h2>
              <p>
                Documents registered under this department.
              </p>
            </div>
          </div>

          <div className="document-list">
            {departmentDocuments.map((document) => (
              <DocumentRow
                key={document.id}
                document={document}
              />
            ))}

            {departmentDocuments.length === 0 && (
              <div className="empty-state">
                No documents available.
              </div>
            )}
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}