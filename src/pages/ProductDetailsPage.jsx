// pages/ProductDetailsPage.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ChevronRight, Star, ShoppingCart, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

const productsData = [
  { id: 1, name: "Amla Pickle", category: "Pickles", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop", basePrice: 300, rating: 4, reviews: 89, weights: ["500g", "1kg"], inStock: true },
  { id: 2, name: "Avarebele Mixture", category: "Snacks", image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1200&auto=format&fit=crop", basePrice: 250, rating: 4, reviews: 62, weights: ["500g", "1kg"], inStock: true },
  { id: 3, name: "Benne Murukku", category: "Snacks", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop", basePrice: 150, rating: 5, reviews: 114, weights: ["250g", "500g"], inStock: true },
  { id: 4, name: "Besan Laddu", category: "Sweets", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1200&auto=format&fit=crop", basePrice: 250, rating: 4, reviews: 77, weights: ["250g", "500g"], inStock: true },
  { id: 5, name: "Mango Pickle", category: "Pickles", image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop", basePrice: 350, rating: 5, reviews: 203, weights: ["500g", "1kg"], inStock: true },
  { id: 6, name: "Spicy Powder", category: "Powders", image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop", basePrice: 180, rating: 3, reviews: 45, weights: ["250g", "500g"], inStock: false },
];

const weightMultiplier = [1, 2];

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [selectedWeightIdx, setSelectedWeightIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const imgRef = useRef(null);

  const product = productsData.find(p => p.id === Number(id));

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  // Parallax on product image
  useEffect(() => {
    const onScroll = () => {
      if (imgRef.current) {
        imgRef.current.style.transform = `scale(1.08) translateY(${window.scrollY * 0.12}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center pt-[100px] gap-4">
        <p className="text-2xl font-semibold text-gray-600">Product not found.</p>
        <button onClick={() => navigate("/shop")} className="flex items-center gap-2 text-yellow-500 font-medium hover:underline">
          <ArrowLeft size={18} /> Back to Shop
        </button>
      </div>
    );
  }

  const currentPrice = product.basePrice * weightMultiplier[selectedWeightIdx];
  const totalPrice = currentPrice * quantity;

  const handleAddToCart = () => {
    addToCart({ id: product.id, name: product.name, price: currentPrice, quantity, weight: product.weights[selectedWeightIdx], image: product.image });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const StarRating = ({ rating, max = 5 }) => (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star key={i} size={18} className={i < rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"} />
      ))}
    </div>
  );

  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] overflow-x-hidden">

      {/* ── BLACK WIPE: slides out left on mount ── */}
      <div className={`pd-wipe ${mounted ? "pd-wipe-out" : ""}`} />

      <div className="pt-[90px] lg:pt-[110px] pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1200px] mx-auto">

          {/* Breadcrumb drops down */}
          <nav className={`pd-breadcrumb flex items-center gap-1 text-sm text-gray-500 mb-6 flex-wrap ${mounted ? "pd-breadcrumb-in" : ""}`}>
            <Link to="/" className="hover:text-yellow-600 transition">Home</Link>
            <ChevronRight size={14} />
            <Link to="/shop" className="hover:text-yellow-600 transition">Shop</Link>
            <ChevronRight size={14} />
            <span className="hover:text-yellow-600 transition cursor-pointer">{product.category}</span>
            <ChevronRight size={14} />
            <span className="text-gray-800 font-medium">{product.name}</span>
          </nav>

          {/* MAIN CARD */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

              {/* LEFT: IMAGE — dramatic zoom-out reveal */}
              <div className={`relative bg-gray-50 flex items-center justify-center min-h-[320px] lg:min-h-[520px] overflow-hidden pd-img-panel ${mounted ? "pd-img-panel-in" : ""}`}>
                {/* Yellow bar sweeps across then reveals image */}
                <div className={`pd-img-sweep ${mounted ? "pd-img-sweep-out" : ""}`} />
                <div className="w-full h-full absolute inset-0 overflow-hidden p-6 sm:p-10 flex items-center justify-center">
                  <div className="w-full max-w-[480px] aspect-square rounded-xl overflow-hidden shadow-xl">
                    <img
                      ref={imgRef}
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      style={{ transform: "scale(1.08) translateY(0px)", transition: "transform 0.1s linear" }}
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT: DETAILS — lines stagger in */}
              <div className="p-6 sm:p-10 flex flex-col justify-center">

                <h1 className={`pd-line pd-line1 text-[28px] sm:text-[36px] font-black text-gray-900 leading-tight ${mounted ? "pd-line-in" : ""}`}>
                  {product.name}
                </h1>

                <div className={`pd-line pd-line2 flex items-center gap-2 mt-3 ${mounted ? "pd-line-in" : ""}`}>
                  <StarRating rating={product.rating} />
                  <span className="text-sm text-gray-500">({product.reviews} reviews)</span>
                </div>

                <div className={`pd-line pd-line3 border-t border-gray-100 my-5 ${mounted ? "pd-line-in" : ""}`} />

                {/* Weight */}
                <div className={`pd-line pd-line4 ${mounted ? "pd-line-in" : ""}`}>
                  <p className="text-sm font-semibold text-gray-700 mb-3">Select Weight</p>
                  <div className="flex gap-3 flex-wrap">
                    {product.weights.map((weight, idx) => {
                      const price = product.basePrice * weightMultiplier[idx];
                      const isSelected = selectedWeightIdx === idx;
                      return (
                        <button key={weight}
                          onClick={() => { setSelectedWeightIdx(idx); setQuantity(1); }}
                          className={`flex flex-col items-center justify-center border-2 rounded-lg w-[110px] sm:w-[130px] py-3 transition-all duration-200 ${isSelected ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300 bg-white"}`}>
                          <span className={`font-bold text-base ${isSelected ? "text-green-700" : "text-gray-800"}`}>{weight}</span>
                          <span className={`text-sm mt-0.5 ${isSelected ? "text-green-600" : "text-gray-500"}`}>₹{price}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Price */}
                <div className={`pd-line pd-line5 mt-6 ${mounted ? "pd-line-in" : ""}`}>
                  <p className="text-[40px] sm:text-[48px] font-black text-green-600 leading-none tabular-nums">
                    ₹{currentPrice}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">Weight: {product.weights[selectedWeightIdx]}</p>
                </div>

                {/* Qty */}
                <div className={`pd-line pd-line6 mt-5 ${mounted ? "pd-line-in" : ""}`}>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Quantity</p>
                  <div className="flex items-center">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="w-10 h-10 border border-gray-300 rounded-l-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 transition text-lg font-medium">−</button>
                    <span className="w-12 h-10 border-t border-b border-gray-300 flex items-center justify-center font-bold text-gray-800">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)}
                      className="w-10 h-10 border border-gray-300 rounded-r-lg flex items-center justify-center text-gray-700 hover:bg-gray-100 transition text-lg font-medium">+</button>
                  </div>
                </div>

                {/* CTA */}
                <div className={`pd-line pd-line7 ${mounted ? "pd-line-in" : ""}`}>
                  <button onClick={handleAddToCart} disabled={!product.inStock}
                    className={`mt-6 w-full h-[54px] rounded-xl font-bold text-white text-base flex items-center justify-center gap-2 transition-all duration-300 active:scale-[0.97] ${product.inStock ? addedToCart ? "bg-green-500 hover:bg-green-600 scale-[0.98]" : "bg-yellow-400 hover:bg-yellow-500 hover:-translate-y-0.5 hover:shadow-lg" : "bg-gray-300 cursor-not-allowed"}`}>
                    {!product.inStock ? "Out of Stock" : addedToCart ? "✓ Added to Cart!" : (
                      <><ShoppingCart size={18} /> Add to Cart – ₹{totalPrice}</>
                    )}
                  </button>
                  {product.inStock && <p className="mt-3 text-sm text-green-600 font-medium">✓ In Stock</p>}
                </div>

              </div>
            </div>
          </div>

          <button onClick={() => navigate("/shop")}
            className={`mt-6 flex items-center gap-2 text-gray-500 hover:text-yellow-600 transition text-sm font-medium pd-back ${mounted ? "pd-back-in" : ""}`}>
            <ArrowLeft size={16} /> Back to Shop
          </button>
        </div>
      </div>

      <style>{`
      

        /* ── BREADCRUMB ── */
        .pd-breadcrumb { opacity: 0; transform: translateY(-14px); transition: opacity 0.5s ease 0.15s, transform 0.5s ease 0.15s; }
        .pd-breadcrumb-in { opacity: 1; transform: translateY(0); }

        /* ── IMAGE PANEL: fades in after wipe ── */
        .pd-img-panel { opacity: 0; transition: opacity 0.4s ease 0.2s; }
        .pd-img-panel-in { opacity: 1; }

        /* Yellow sweep bar over image */
        .pd-img-sweep {
          position: absolute; inset: 0;
          background: #facc15;
          z-index: 2;
          transform: translateX(0);
          transition: transform 0.65s cubic-bezier(0.76, 0, 0.24, 1) 0.6s;
        }
        .pd-img-sweep-out { transform: translateX(101%); }

        /* ── DETAIL LINES: stagger in ── */
        .pd-line { opacity: 0; transform: translateX(30px); transition: opacity 0.5s ease, transform 0.5s cubic-bezier(0.22,1,0.36,1); }
        .pd-line-in { opacity: 1; transform: translateX(0); }
        .pd-line1.pd-line-in { transition-delay: 0.8s; }
        .pd-line2.pd-line-in { transition-delay: 0.88s; }
        .pd-line3.pd-line-in { transition-delay: 0.93s; }
        .pd-line4.pd-line-in { transition-delay: 0.98s; }
        .pd-line5.pd-line-in { transition-delay: 1.04s; }
        .pd-line6.pd-line-in { transition-delay: 1.10s; }
        .pd-line7.pd-line-in { transition-delay: 1.16s; }

        /* ── BACK BUTTON ── */
        .pd-back { opacity: 0; transition: opacity 0.4s ease 0.3s; }
        .pd-back-in { opacity: 1; }
      `}</style>
    </div>
  );
}