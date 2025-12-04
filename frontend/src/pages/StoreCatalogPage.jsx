import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import { listProducts } from "../services/productsApi";

function StoreCatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Carga inicial de productos
  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await listProducts();
        const items = Array.isArray(data) ? data : data?.results || [];
        setProducts(items);
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el catálogo de productos.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  // Filtrar solo productos visibles al cliente
  const visibleProducts = useMemo(
    () =>
      products.filter(
        (p) => p.is_active && (p.stock ?? 0) > 0
      ),
    [products]
  );

  return (
    <div className="space-y-5">
      {/* Header tienda */}
      <div>
        <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">
          TIENDA
        </p>
        <h2 className="mt-1 text-xl font-semibold text-slate-900">
          Colección Parcero MX
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Camisetas oversized y productos seleccionados, conectando Colombia y
          México.
        </p>
      </div>

      {/* Estado de carga / error */}
      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16 text-sm text-slate-500">
          Cargando productos de la tienda...
        </div>
      ) : visibleProducts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-6 text-sm text-slate-500">
          Aún no hay productos activos con stock disponible.
          <br />
          Activa algunos productos desde el panel de administración para que
          aparezcan aquí.
        </div>
      ) : (
        <section>
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
            <span>
              Mostrando{" "}
              <span className="font-semibold text-slate-900">
                {visibleProducts.length}
              </span>{" "}
              productos
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default StoreCatalogPage;
