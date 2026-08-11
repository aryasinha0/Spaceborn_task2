"use client";

import AuthGuard from "./AuthGuard";
import Sidebar from "./Sidebar";

export default function ProtectedShell({ children }) {
  return (
    <AuthGuard>
      <div className="application-layout">
        <Sidebar />

        <main className="application-content">
          {children}
        </main>
      </div>
    </AuthGuard>
  );
}