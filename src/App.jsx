import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import InventoryPage from "./pages/InventoryPage";
import CreateProductPage from "./pages/CreateProductPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 p-6">
        <Routes>
          <Route path="/" element={<InventoryPage />} />
          <Route path="/products/new" element={<CreateProductPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
