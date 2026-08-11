"use client";

import ProtectedShell from "@/components/ProtectedShell";
import { dashboardStats } from "@/lib/data";

export default function AdminPage() {
  return (
    <ProtectedShell>
      <div className="page-container">
        <header className="page-header">
          <div>
            <div className="breadcrumb">
              SPACEBORN / ADMIN
            </div>

            <h1>Admin Panel</h1>

            <p>
              Manage registry configuration and system
              activity.
            </p>
          </div>
        </header>

        <section className="admin-grid">
          <div className="admin-card">
            <div className="admin-card-icon">▤</div>
            <h3>Document Management</h3>
            <p>
              Configure document types, statuses and
              registry rules.
            </p>

            <button className="secondary-button">
              Configure
            </button>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon">♙</div>
            <h3>User Management</h3>
            <p>
              Manage accounts, permissions and department
              access.
            </p>

            <button className="secondary-button">
              Manage Users
            </button>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon">⚙</div>
            <h3>System Settings</h3>
            <p>
              Configure core system settings and
              preferences.
            </p>

            <button className="secondary-button">
              Settings
            </button>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon">◷</div>
            <h3>Audit Log</h3>
            <p>
              Review recent administrative and system
              activity.
            </p>

            <button className="secondary-button">
              View Logs
            </button>
          </div>
        </section>

        <section className="content-panel admin-status-panel">
          <div className="panel-header">
            <div>
              <h2>System Status</h2>
              <span>
                All dummy services operational
              </span>
            </div>

            <span className="online-badge">
              ● Operational
            </span>
          </div>

          <div className="system-status-list">
            {dashboardStats.map((item) => (
              <div
                className="system-status-item"
                key={item.label}
              >
                <span>{item.label}</span>
                <strong>Operational</strong>
              </div>
            ))}
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}