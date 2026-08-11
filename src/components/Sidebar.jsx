"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getCurrentUser, logout } from "@/lib/auth";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const user = getCurrentUser();

  function isActive(path) {
    if (path === "/dashboard") {
      return pathname === "/dashboard";
    }

    return pathname.startsWith(path);
  }

  function handleLogout() {
    logout();
    router.replace("/");
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <Link href="/dashboard" className="app-brand">
          <div className="app-brand-icon">S</div>

          <div>
            <div className="app-brand-name">SPACEBORN</div>
            <div className="app-brand-subtitle">
              CORE SYSTEMS
            </div>
          </div>
        </Link>
      </div>

      <nav className="main-navigation">
        <div className="nav-section-title">SYSTEM</div>

        <Link
          href="/dashboard"
          className={`sidebar-link ${
            isActive("/dashboard") ? "active" : ""
          }`}
        >
          <span className="sidebar-link-icon">▦</span>
          <span>Dashboard</span>
        </Link>

        <Link
          href="/documents"
          className={`sidebar-link ${
            isActive("/documents") ? "active" : ""
          }`}
        >
          <span className="sidebar-link-icon">▤</span>
          <span>Documents</span>
        </Link>

        <Link
          href="/departments"
          className={`sidebar-link ${
            isActive("/departments") ? "active" : ""
          }`}
        >
          <span className="sidebar-link-icon">▥</span>
          <span>Departments</span>
        </Link>

        <div className="nav-section-title admin-nav-title">
          ADMIN
        </div>

        <Link
          href="/admin"
          className={`sidebar-link ${
            isActive("/admin") ? "active" : ""
          }`}
        >
          <span className="sidebar-link-icon">⚙</span>
          <span>Admin Panel</span>
        </Link>

        <Link
          href="/users"
          className={`sidebar-link ${
            isActive("/users") ? "active" : ""
          }`}
        >
          <span className="sidebar-link-icon">♙</span>
          <span>Accounts</span>
        </Link>
      </nav>

      <div className="sidebar-account">
        <div className="account-avatar">
          {user?.name?.charAt(0) || "A"}
        </div>

        <div className="account-details">
          <strong>{user?.name || "John Smith"}</strong>
          <span>{user?.role || "Administrator"}</span>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
          title="Sign out"
        >
          ↪
        </button>
      </div>
    </aside>
  );
}