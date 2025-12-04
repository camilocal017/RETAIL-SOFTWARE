// frontend/src/pages/ProductsPage.jsx
import React, { useEffect, useMemo, useState } from "react";
import ProductsSearchBar from "../components/ProductsSearchBar";
import ProductsTable from "../components/ProductsTable";
import ProductFormDrawer from "../components/ProductFormDrawer";
import {
  listProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productsApi";


const EMPTY_PRODUCT = {
  id: null,
  name: "",
  sku: "",
  price: "",
  stock: "",
  category: "",
  image_url: "",
  description: "",
  is_active: true,
};

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError("");
        const { data } = await listProducts();
        const items = Array.isArray(data) ? data : data?.results || [];
        setProducts(items);
      } catch (err) {
        console.error(err);
        setError(err.message || "Error cargando productos.");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (search.trim() !== "") {
      const term = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(term) ||
          p.sku?.toLowerCase().includes(term) ||
          p.category?.toLowerCase().includes(term)
      );
    }

    if (statusFilter !== "all") {
      const isActive = statusFilter === "active";
      result = result.filter((p) => p.is_active === isActive);
    }

    if (sortBy === "newest") {
      result.sort((a, b) => (b.id || 0) - (a.id || 0));
    } else if (sortBy === "price_asc") {
      result.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "price_desc") {
      result.sort((a, b) => (b.price || 0) - (a.price || 0));
    } else if (sortBy === "stock_asc") {
      result.sort((a, b) => (a.stock || 0) - (b.stock || 0));
    } else if (sortBy === "stock_desc") {
      result.sort((a, b) => (b.stock || 0) - (a.stock || 0));
    }

    return result;
  }, [products, search, statusFilter, sortBy]);

  const openCreateDrawer = () => {
    setEditingProduct(null);
    setIsDrawerOpen(true);
  };

  const openEditDrawer = (product) => {
    setEditingProduct(product);
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    if (saving) return;
    setEditingProduct(null);
    setIsDrawerOpen(false);
  };

  const handleDelete = async (product) => {
    if (!window.confirm(`¿Eliminar el producto "${product.name}"?`)) return;

    try {
      setError("");
      await deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      console.error(err);
      setError(err.message || "Error eliminando el producto.");
    }
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    setError("");

    try {
      if (!formData.name.trim()) {
        throw new Error("El nombre es obligatorio.");
      }
      if (formData.price === "" || Number(formData.price) < 0) {
        throw new Error("El precio debe ser mayor o igual a 0.");
      }
      if (formData.stock === "" || Number(formData.stock) < 0) {
        throw new Error("El stock debe ser mayor o igual a 0.");
      }

      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      let saved;
      if (editingProduct?.id) {
        saved = await updateProduct(editingProduct.id, payload);
        setProducts((prev) =>
          prev.map((p) => (p.id === saved.id ? saved : p))
        );
      } else {
        saved = await createProduct(payload);
        setProducts((prev) => [saved, ...prev]);
      }

      closeDrawer();
    } catch (err) {
      console.error(err);
      setError(err.message || "Error guardando el producto.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto w-full max-w-6xl space-y-4">
        {/* Header */}
        <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-slate-400">
              INVENTARIO
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
              Gestión de productos
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Administra tu catálogo de camisetas Parcero MX y otros productos.
            </p>
          </div>
          <button
            onClick={openCreateDrawer}
            className="inline-flex items-center justify-center rounded-xl border border-transparent bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
          >
            + Nuevo producto
          </button>
        </header>

        <ProductsSearchBar
          search={search}
          onSearchChange={setSearch}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />

        {error && (
          <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <ProductsTable
          products={filteredProducts}
          loading={loading}
          onEdit={openEditDrawer}
          onDelete={handleDelete}
        />
      </div>

      <ProductFormDrawer
        open={isDrawerOpen}
        onClose={closeDrawer}
        initialData={editingProduct || EMPTY_PRODUCT}
        onSubmit={handleSubmit}
        saving={saving}
      />
    </div>
  );
}

export default ProductsPage;

