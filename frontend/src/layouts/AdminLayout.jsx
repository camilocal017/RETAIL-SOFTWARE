import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="flex h-screen">
        {/* Sidebar */}
        <aside className="hidden w-60 flex-col border-r border-slate-800 bg-slate-900/60 p-4 md:flex">
          <div className="mb-6">
            <h1 className="text-lg font-semibold tracking-tight">
              Parcero MX
            </h1>
            <p className="text-xs text-slate-400">
              Panel administrador
            </p>
          </div>

          <nav className="space-y-1 text-sm">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 transition ${
                  isActive
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/admin/products"
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 transition ${
                  isActive
                    ? "bg-slate-100 text-slate-900"
                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                }`
              }
            >
              Productos
            </NavLink>
          </nav>
        </aside>

        {/* Contenido */}
        <main className="flex-1 bg-slate-50 text-slate-900">
          {/* Topbar simple */}
          <header className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-slate-400">
                ADMIN
              </p>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span>camilo@parceromx.com</span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">
                CC
              </div>
            </div>
          </header>

          <div className="px-4 py-6 md:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
