import React from "react";

function ProductsTable({ products = [], loading = false, onEdit, onDelete }) {
  const getStockBadge = (stock) => {
    if (stock <= 0) return "bg-red-50 text-red-600 border-red-100";
    if (stock < 10) return "bg-amber-50 text-amber-700 border-amber-100";
    return "bg-emerald-50 text-emerald-700 border-emerald-100";
  };

  if (loading) {
    return (
      <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-center px-6 py-16 text-sm text-slate-500">
          Cargando productos...
        </div>
      </section>
    );
  }

  if (!loading && products.length === 0) {
    return (
      <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center text-sm text-slate-500">
          <p className="font-medium text-slate-600">No hay productos para mostrar.</p>
          <p className="mt-1 text-slate-400">Ajusta los filtros o crea un nuevo producto.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl shadow-slate-200/60">
      <div className="w-full overflow-x-auto">
        <table className="w-full border-separate border-spacing-0 text-left text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Producto
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                SKU
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Categoría
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Precio
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Stock
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                Estado
              </th>
              <th className="sticky top-0 z-10 border-b border-slate-200 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 text-right">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, idx) => {
              const isLast = idx === products.length - 1;
              const stockBadge = getStockBadge(product.stock ?? 0);

              return (
                <tr
                  key={product.id || `row-${idx}`}
                  className="transition hover:bg-slate-50/70"
                >
                  <td
                    className={`border-b px-6 py-4 align-middle ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="h-10 w-10 rounded-lg object-cover ring-1 ring-slate-100"
                        />
                      ) : (
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-medium uppercase tracking-wide text-slate-500">
                          IMG
                        </div>
                      )}
                      <div>
                        <div className="text-sm font-medium text-slate-900">
                          {product.name || "Sin nombre"}
                        </div>
                        {product.description && (
                          <div className="line-clamp-1 text-xs text-slate-400">
                            {product.description}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-xs text-slate-500 ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    {product.sku || "—"}
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-xs text-slate-500 ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    {product.category || "—"}
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-sm text-slate-900 ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    ${Number(product.price || 0).toLocaleString("es-MX", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-sm ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${stockBadge}`}
                    >
                      {product.stock ?? 0} uds
                    </span>
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-xs ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                        product.is_active
                          ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                          : "bg-slate-100 text-slate-500 border-slate-200"
                      }`}
                    >
                      {product.is_active ? "Activo" : "Inactivo"}
                    </span>
                  </td>
                  <td
                    className={`border-b px-6 py-4 text-xs ${
                      isLast ? "border-none" : "border-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onEdit?.(product)}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => onDelete?.(product)}
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-600 shadow-sm transition hover:bg-red-100"
                      >
                        Eliminar
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ProductsTable;

