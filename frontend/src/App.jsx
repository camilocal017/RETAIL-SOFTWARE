import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import ProductsPage from "./pages/ProductsPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import StoreCatalogPage from "./pages/StoreCatalogPage";

import AdminLayout from "./layouts/AdminLayout";
import StoreLayout from "./layouts/StoreLayout";

function App() {
  return (
    <Routes>
      <Route element={<StoreLayout />}>
        <Route path="/" element={<StoreCatalogPage />} />
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboardPage />} />
        <Route path="products" element={<ProductsPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
