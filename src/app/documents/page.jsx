"use client";

import { useMemo, useState } from "react";
import ProtectedShell from "@/components/ProtectedShell";
import DocumentRow from "@/components/DocumentRow";
import { documents, departments } from "@/lib/data";

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");

  const filteredDocuments = useMemo(() => {
    return documents.filter((document) => {
      const matchesSearch =
        document.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        document.department
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesDepartment =
        department === "all" ||
        document.departmentId === department;

      return matchesSearch && matchesDepartment;
    });
  }, [search, department]);

  return (
    <ProtectedShell>
      <div className="page-container">
        <header className="page-header">
          <div>
            <div className="breadcrumb">
              SPACEBORN / DOCUMENTS
            </div>

            <h1>Documents</h1>

            <p>
              Search and manage all registered documents.
            </p>
          </div>

          <button className="primary-button">
            + New Document
          </button>
        </header>

        <section className="filter-panel">
          <div className="search-box">
            <span>⌕</span>

            <input
              type="text"
              placeholder="Search documents..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <select
            value={department}
            onChange={(event) =>
              setDepartment(event.target.value)
            }
          >
            <option value="all">
              All departments
            </option>

            {departments.map((item) => (
              <option
                key={item.id}
                value={item.id}
              >
                {item.name}
              </option>
            ))}
          </select>
        </section>

        <section className="content-panel">
          <div className="panel-header">
            <div>
              <h2>Document Registry</h2>
              <span>
                {filteredDocuments.length} documents
              </span>
            </div>
          </div>

          <div className="document-list">
            {filteredDocuments.map((document) => (
              <DocumentRow
                key={document.id}
                document={document}
              />
            ))}

            {filteredDocuments.length === 0 && (
              <div className="empty-state">
                <div className="empty-icon">⌕</div>
                <h3>No documents found</h3>
                <p>
                  Try changing your search or department
                  filter.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </ProtectedShell>
  );
}