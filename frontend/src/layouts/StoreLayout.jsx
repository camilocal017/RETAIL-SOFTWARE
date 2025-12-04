import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function StoreLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar pública */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
          <NavLink to="/" className="text-lg font-semibold tracking-tight">
            Parcero MX
          </NavLink>

          <nav className="flex items-center gap-4 text-sm text-slate-600">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "font-semibold text-slate-900" : "hover:text-slate-900"
              }
            >
              Tienda
            </NavLink>
            {/* Más adelante: carrito, login, etc. */}
            <NavLink
              to="/admin"
              className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              Admin
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6 md:px-8">
        <Outlet />
      </main>
    </div>
  );
}

export default StoreLayout;
