import { Routes, Route } from "react-router-dom";

import MainLayout from "./components/MainLayout";

import HomePage from "./pages/HomePage";
import ShoppingPage from "./pages/ShoppingPage";
import ContactPage from "./pages/ContactPage";
import ProductDetailsPage from "./pages/ProductDetailsPage";
import AddToCart from "./pages/AddToCart";

function App() {
  return (
    <Routes>

      <Route element={<MainLayout />}>

        <Route path="/" element={<HomePage />} />

        <Route
          path="/shop"
          element={<ShoppingPage />}
        />
        <Route
          path="/contact"
          element={<ContactPage />}
        />
        <Route
          path="/cart"
          element={<AddToCart />}
        />
        <Route path="/product/:id" element={<ProductDetailsPage />} />
      </Route>

    </Routes>
  );
}

export default App;