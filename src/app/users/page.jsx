"use client";

import ProtectedShell from "@/components/ProtectedShell";
import { users } from "@/lib/data";

export default function UsersPage() {
  return (
    <ProtectedShell>
      <div className="page-container">
        <header className="page-header">
          <div>
            <div className="breadcrumb">
              SPACEBORN / ACCOUNTS
            </div>

            <h1>Accounts</h1>

            <p>
              Manage Spaceborn system users.
            </p>
          </div>

          <button className="primary-button">
            + Add User
          </button>
        </header>

        <section className="content-panel">
          <div className="panel-header">
            <div>
              <h2>System Accounts</h2>

              <span>
                {users.length} registered users
              </span>
            </div>
          </div>

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Status</th>
                  <th>Last Login</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <div className="table-user">
                        <div className="table-avatar">
                          {user.name.charAt(0)}
                        </div>

                        <div>
                          <strong>{user.name}</strong>
                          <span>{user.email}</span>
                        </div>
                      </div>
                    </td>

                    <td>{user.role}</td>

                    <td>{user.department}</td>

                    <td>
                      <span
                        className={`user-status ${
                          user.status === "Active"
                            ? "active"
                            : "inactive"
                        }`}
                      >
                        ● {user.status}
                      </span>
                    </td>

                    <td>{user.lastLogin}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}