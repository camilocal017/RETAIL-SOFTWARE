// frontend/components/ProductCard.jsx
import React from "react";

function ProductCard({ product }) {
  const {
    name,
    price,
    image_url,
    category,
    description,
    stock,
    is_active,
  } = product;

  const agotado = !is_active || stock <= 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* Imagen */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
        {image_url ? (
          <img
            src={image_url}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-medium uppercase tracking-wide text-slate-400">
            Sin imagen
          </div>
        )}

        {agotado && (
          <div className="absolute left-2 top-2 rounded-full bg-slate-900/85 px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide text-white">
            Agotado
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-2 px-3.5 py-3">
        {category && (
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate-400">
            {category}
          </p>
        )}

        <h3 className="line-clamp-1 text-sm font-semibold text-slate-900">
          {name}
        </h3>

        {description && (
          <p className="line-clamp-2 text-xs text-slate-500">{description}</p>
        )}

        <div className="mt-auto flex items-center justify-between pt-1">
          <p className="text-sm font-semibold text-slate-900">
            ${Number(price || 0).toLocaleString("es-MX", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </p>

          {!agotado ? (
            <span className="text-[11px] font-medium text-emerald-600">
              En stock ({stock} uds)
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-400">
              No disponible
            </span>
          )}
        </div>

        {/* Botón (más adelante lo conectamos a carrito / detalle) */}
        <button
          disabled={agotado}
          className={`mt-2 w-full rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
            agotado
              ? "cursor-not-allowed bg-slate-100 text-slate-400"
              : "bg-slate-900 text-white hover:bg-slate-800"
          }`}
        >
          {agotado ? "No disponible" : "Ver detalle"}
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
