"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ProtectedShell from "@/components/ProtectedShell";
import { documents } from "@/lib/data";

export default function DocumentDetailsPage() {
  const params = useParams();

  const document = documents.find(
    (item) => item.id === params.id
  );

  if (!document) {
    return (
      <ProtectedShell>
        <div className="page-container">
          <div className="empty-state large">
            <div className="empty-icon">!</div>
            <h2>Document not found</h2>
            <p>
              The requested document does not exist in the
              dummy registry.
            </p>

            <Link
              href="/documents"
              className="primary-button"
            >
              Back to Documents
            </Link>
          </div>
        </div>
      </ProtectedShell>
    );
  }

  return (
    <ProtectedShell>
      <div className="page-container">
        <Link
          href="/documents"
          className="back-link"
        >
          ← Back to Documents
        </Link>

        <header className="detail-header">
          <div>
            <div className="breadcrumb">
              DOCUMENT / {document.id}
            </div>

            <h1>{document.title}</h1>

            <p>{document.description}</p>
          </div>

          <div
            className={`large-status ${document.status
              .toLowerCase()
              .replace(" ", "-")}`}
          >
            {document.status}
          </div>
        </header>

        <section className="detail-grid">
          <div className="content-panel">
            <div className="panel-header">
              <h2>Document Information</h2>
            </div>

            <div className="details-list">
              <div>
                <span>Document ID</span>
                <strong>{document.id}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{document.department}</strong>
              </div>

              <div>
                <span>Type</span>
                <strong>{document.type}</strong>
              </div>

              <div>
                <span>Version</span>
                <strong>{document.version}</strong>
              </div>

              <div>
                <span>Author</span>
                <strong>{document.author}</strong>
              </div>

              <div>
                <span>File Size</span>
                <strong>{document.size}</strong>
              </div>

              <div>
                <span>Last Updated</span>
                <strong>{document.updated}</strong>
              </div>
            </div>
          </div>

          <div className="content-panel document-preview">
            <div className="panel-header">
              <h2>Preview</h2>
            </div>

            <div className="fake-document">
              <div className="fake-document-header">
                SPACEBORN CORE SYSTEMS
              </div>

              <div className="fake-document-title">
                {document.title}
              </div>

              <div className="fake-document-line" />
              <div className="fake-document-line" />
              <div className="fake-document-line short" />
              <div className="fake-document-line" />
              <div className="fake-document-line" />
            </div>
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}