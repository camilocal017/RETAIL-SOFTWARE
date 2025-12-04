import React from "react";

function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">
          RESUMEN
        </p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900">
          Dashboard de ventas
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Aquí verás métricas clave de tu tienda Parcero MX.
        </p>
      </div>

      {/* Cards placeholder – luego las hacemos reales */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Ingresos (últimos 30 días)</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">$0.00</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Pedidos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">0</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
          <p className="text-xs text-slate-500">Productos activos</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">0</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
