"use client";

import ProtectedShell from "@/components/ProtectedShell";
import SystemCard from "@/components/SystemCard";
import { departments } from "@/lib/data";

export default function DepartmentsPage() {
  return (
    <ProtectedShell>
      <div className="page-container">
        <header className="page-header">
          <div>
            <div className="breadcrumb">
              SPACEBORN / DEPARTMENTS
            </div>

            <h1>Departments</h1>

            <p>
              Core Spaceborn engineering and systems
              departments.
            </p>
          </div>

          <button className="primary-button">
            + Add Department
          </button>
        </header>

        <section className="systems-grid departments-page-grid">
          {departments.map((department) => (
            <SystemCard
              key={department.id}
              department={department}
            />
          ))}
        </section>
      </div>
    </ProtectedShell>
  );
}