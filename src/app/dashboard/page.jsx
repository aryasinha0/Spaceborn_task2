"use client";

import Link from "next/link";
import ProtectedShell from "@/components/ProtectedShell";
import SystemCard from "@/components/SystemCard";
import DocumentRow from "@/components/DocumentRow";
import {
  departments,
  documents,
  dashboardStats
} from "@/lib/data";

export default function DashboardPage() {
  const recentDocuments = documents.slice(0, 5);

  return (
    <ProtectedShell>
      <div className="page-container">
        <header className="page-header">
          <div>
            <div className="breadcrumb">
              SPACEBORN / SYSTEM
            </div>

            <h1>Dashboard</h1>

            <p>
              Welcome back. Here&apos;s the current status of
              the document registry.
            </p>
          </div>

          <Link
            href="/documents"
            className="primary-button"
          >
            + New Document
          </Link>
        </header>

        <section className="stats-grid">
          {dashboardStats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-card-top">
                <div className="stat-icon">
                  {stat.icon}
                </div>

                <span className="stat-indicator">
                  ●
                </span>
              </div>

              <div className="stat-value">
                {stat.value}
              </div>

              <div className="stat-label">
                {stat.label}
              </div>

              <div className="stat-change">
                {stat.change}
              </div>
            </div>
          ))}
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Core Systems</h2>
              <p>
                Browse documents by department.
              </p>
            </div>

            <Link href="/departments">
              View all →
            </Link>
          </div>

          <div className="systems-grid">
            {departments.map((department) => (
              <SystemCard
                key={department.id}
                department={department}
              />
            ))}
          </div>
        </section>

        <section className="dashboard-section">
          <div className="section-header">
            <div>
              <h2>Recently Updated Documents</h2>
              <p>
                Latest changes across the registry.
              </p>
            </div>

            <Link href="/documents">
              View all →
            </Link>
          </div>

          <div className="document-list">
            {recentDocuments.map((document) => (
              <DocumentRow
                key={document.id}
                document={document}
              />
            ))}
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}