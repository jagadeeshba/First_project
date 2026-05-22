// src/pages/ShoppingPage.jsx
import React, { useState, useMemo, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, X, Filter, Check, ShoppingCart } from "lucide-react";
import { useCart } from "../context/CartContext";

const productsData = [
  { id: 1, name: "Amla Pickle", price: 300, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=1200&auto=format&fit=crop", category: "Pickles", weights: ["500g", "1kg"] },
  { id: 2, name: "Avarebele Mixture", price: 250, image: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?q=80&w=1200&auto=format&fit=crop", category: "Snacks", weights: ["500g", "1kg"] },
  { id: 3, name: "Benne Murukku", price: 150, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop", category: "Snacks", weights: ["250g", "500g"] },
  { id: 4, name: "Besan Laddu", price: 250, image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1200&auto=format&fit=crop", category: "Sweets", weights: ["250g", "500g"] },
  { id: 5, name: "Mango Pickle", price: 350, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=1200&auto=format&fit=crop", category: "Pickles", weights: ["500g", "1kg"] },
  { id: 6, name: "Spicy Powder", price: 180, image: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=1200&auto=format&fit=crop", category: "Powders", weights: ["250g", "500g"] },
];

const categories = ["All Products", "Pickles", "Snacks", "Sweets", "Powders"];
const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest First", value: "newest" },
  { label: "Popularity", value: "popularity" },
];

// ── Moved OUTSIDE ShoppingPage so it never remounts on parent state change ──
const MobileBottomSheet = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-60 z-50" onClick={onClose} />
      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 sheet-up max-h-[80vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X size={24} /></button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </>
  );
};

const ProductCard = ({
  product, index, curtainDone,
  selectedWeights, cartQuantities,
  onWeightSelect, onAddToCart, onIncrement, onDecrement, onNavigate
}) => {
  const [btnAnimating, setBtnAnimating] = useState(false);
  const selectedWeight = selectedWeights[product.id] || product.weights[0];
  const qty = cartQuantities[product.id] || 0;
  const delay = curtainDone ? `${index * 0.06}s` : `${1.1 + index * 0.06}s`;

  const triggerAnimation = (e, handler) => {
    e.stopPropagation();
    setBtnAnimating(true);
    handler(e, product);
    setTimeout(() => setBtnAnimating(false), 350);
  };

  const QtyController = ({ mobile }) => (
    <div className={`flex items-center ${mobile ? "w-full" : ""}`}>
      <button
        onClick={(e) => { e.stopPropagation(); onDecrement(e, product); }}
        className="w-10 h-10 border border-gray-300 rounded-l-lg flex items-center justify-center text-gray-700 hover:bg-red-50 hover:border-red-300 hover:text-red-500 transition text-lg font-medium active:scale-90"
      >−</button>
      <span className={`h-10 border-t border-b border-yellow-300 bg-yellow-50 flex items-center justify-center font-black text-gray-800 text-base tabular-nums transition-all ${mobile ? "flex-1" : "w-12"} ${btnAnimating ? "scale-125 text-yellow-600" : "scale-100"}`}>
        {qty}
      </span>
      <button
        onClick={(e) => triggerAnimation(e, onIncrement)}
        className="w-10 h-10 border border-gray-300 rounded-r-lg flex items-center justify-center text-gray-700 hover:bg-green-50 hover:border-green-300 hover:text-green-600 transition text-lg font-medium active:scale-90"
      >+</button>
    </div>
  );

  return (
    <div
      className="product-card bg-white rounded-xl shadow-md overflow-hidden group"
      style={{ animationDelay: delay }}
    >
      {/* Mobile */}
      <div className="block sm:hidden">
        <div className="flex gap-4 p-4">
          <div onClick={() => onNavigate(product.id)}
            className="w-[110px] h-[110px] shrink-0 rounded-lg overflow-hidden bg-gray-100 cursor-pointer">
            <img src={product.image} alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-800 line-clamp-2">{product.name}</h2>
            <div className="flex gap-2 mt-2 flex-wrap">
              {product.weights.map(w => (
                <button key={w} onClick={(e) => { e.stopPropagation(); onWeightSelect(e, product.id, w); }}
                  className={`border text-xs px-2 py-1 rounded transition ${selectedWeight === w ? "bg-green-500 text-white border-green-500" : "border-green-500 text-green-600 hover:bg-green-50"}`}>{w}</button>
              ))}
            </div>
            <p className="mt-3 text-2xl font-bold text-green-600">₹{product.price}</p>
            {qty > 0 ? (
              <div className="mt-3"><QtyController mobile /></div>
            ) : (
              <button
                onClick={(e) => triggerAnimation(e, onAddToCart)}
                className={`mt-3 w-full h-10 rounded-lg text-white font-semibold bg-yellow-400 hover:bg-yellow-500 transition-all duration-200 ${btnAnimating ? "scale-95 brightness-110" : "scale-100"}`}
              >
                {btnAnimating ? "Added! ✓" : "Add to Cart"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden sm:block">
        <div onClick={() => onNavigate(product.id)}
          className="w-full h-[250px] overflow-hidden bg-gray-100 cursor-pointer relative">
          <img src={product.image} alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
          <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
        </div>
        <div className="p-4">
          <h2 className="text-[22px] font-bold text-gray-800 line-clamp-1">{product.name}</h2>
          <div className="flex gap-2 mt-3 flex-wrap">
            {product.weights.map(w => (
              <button key={w} onClick={(e) => { e.stopPropagation(); onWeightSelect(e, product.id, w); }}
                className={`border text-xs px-2 py-1 rounded transition ${selectedWeight === w ? "bg-green-500 text-white border-green-500" : "border-green-500 text-green-600 hover:bg-green-50"}`}>{w}</button>
            ))}
          </div>
          <p className="mt-4 text-[28px] font-bold text-green-600">₹{product.price}</p>
          {qty > 0 ? (
            <div className="mt-4 flex gap-2 items-center">
              <QtyController />
              <button
                onClick={(e) => triggerAnimation(e, onAddToCart)}
                className={`flex-1 h-10 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-1 transition-all duration-200 ${
                  btnAnimating
                    ? "bg-green-600 scale-95"
                    : "bg-green-500 hover:bg-green-600"
                }`}
              >
                <ShoppingCart size={16} />
                {btnAnimating ? "Added!" : "Add More"}
              </button>
            </div>
          ) : (
            <button
              onClick={(e) => triggerAnimation(e, onAddToCart)}
              className={`w-full mt-4 text-white font-semibold h-11 rounded-md transition-all duration-200 ${
                btnAnimating
                  ? "bg-yellow-500 scale-95 brightness-110"
                  : "bg-yellow-400 hover:bg-yellow-500"
              }`}
            >
              {btnAnimating ? "Added to Cart ✓" : "Add to Cart"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default function ShoppingPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [mounted, setMounted] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);
  const [category, setCategory] = useState("All Products");
  const [sortBy, setSortBy] = useState("recommended");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isMobileSortOpen, setIsMobileSortOpen] = useState(false);
  const [selectedWeights, setSelectedWeights] = useState({});
  const [cartQuantities, setCartQuantities] = useState({});
  const parallaxRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    const t2 = setTimeout(() => setCurtainDone(true), 900);
    return () => { clearTimeout(t); clearTimeout(t2); };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (parallaxRef.current) {
        parallaxRef.current.style.transform = `translateY(${window.scrollY * 0.3}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProducts = useMemo(() =>
    category === "All Products" ? productsData : productsData.filter(p => p.category === category),
    [category]
  );
  const sortedProducts = useMemo(() => [...filteredProducts].sort((a, b) => {
    if (sortBy === "price_asc") return a.price - b.price;
    if (sortBy === "price_desc") return b.price - a.price;
    return a.id - b.id;
  }), [filteredProducts, sortBy]);

  const handleWeightSelect = (e, productId, weight) => {
    e.stopPropagation();
    setSelectedWeights(prev => ({ ...prev, [productId]: weight }));
  };

  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    const weight = selectedWeights[product.id] || product.weights[0];
    addToCart(product, weight, product.price);
    setCartQuantities(prev => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  };

  const handleIncrement = (e, product) => {
    e.stopPropagation();
    const weight = selectedWeights[product.id] || product.weights[0];
    addToCart(product, weight, product.price);
    setCartQuantities(prev => ({ ...prev, [product.id]: (prev[product.id] || 1) + 1 }));
  };

  const handleDecrement = (e, product) => {
    e.stopPropagation();
    const newQty = (cartQuantities[product.id] || 1) - 1;
    if (newQty <= 0) {
      setCartQuantities(prev => { const n = { ...prev }; delete n[product.id]; return n; });
    } else {
      setCartQuantities(prev => ({ ...prev, [product.id]: newQty }));
    }
  };


  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] overflow-x-hidden">

      {/* ── CINEMATIC HERO BANNER ── */}
      <div className="relative w-full h-[260px] sm:h-[320px] lg:h-[380px] overflow-hidden bg-blue-400">
        <div ref={parallaxRef} className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
          <p className={`hero-label text-yellow-900 font-semibold tracking-[0.35em] uppercase text-xs sm:text-sm mb-3 ${mounted ? "hero-label-in" : ""}`}>
            Handcrafted with love
          </p>
          <h1 className={`hero-title text-white font-black text-[42px] sm:text-[64px] lg:text-[80px] leading-none tracking-tight ${mounted ? "hero-title-in" : ""}`}>
            Shop All<br />
            <span className="text-yellow-900">Products</span>
          </h1>
          <p className={`hero-sub text-yellow-100 mt-4 text-sm sm:text-base max-w-md ${mounted ? "hero-sub-in" : ""}`}>
            Discover authentic homemade delicacies
          </p>
        </div>

        {/* Decorative diagonal slash */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[60px]">
            <polygon points="0,60 1440,0 1440,60" fill="#f5f5f5" />
          </svg>
        </div>
      </div>

      <div className="pt-6 pb-10 px-4 sm:px-6 lg:px-10">

        {/* Filter bar */}
        <div className={`bg-white shadow-md rounded-xl p-4 sm:p-5 max-w-[1450px] mx-auto filter-bar ${mounted ? "filter-bar-in" : ""}`}>
          <div className="sm:hidden">
            <div className="flex items-center gap-2">
              <button onClick={() => setIsMobileFilterOpen(true)}
                className="flex-1 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center gap-2 shadow-sm hover:border-yellow-400 transition">
                <Filter size={18} /><span className="font-medium text-gray-800">Filter</span>
                {category !== "All Products" && <span className="ml-1 w-2 h-2 bg-yellow-500 rounded-full" />}
              </button>
              <button onClick={() => setIsMobileSortOpen(true)}
                className="flex-1 h-12 bg-white border border-gray-300 rounded-lg flex items-center justify-center gap-2 shadow-sm hover:border-yellow-400 transition">
                <span className="font-medium text-gray-800">Sort</span><ChevronDown size={16} />
              </button>
            </div>
          </div>

          <MobileBottomSheet isOpen={isMobileFilterOpen} onClose={() => setIsMobileFilterOpen(false)} title="Filter by Category">
            <div className="space-y-2">
              {categories.map(cat => (
                <button key={cat} onClick={() => { setCategory(cat); setIsMobileFilterOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition flex justify-between items-center ${category === cat ? "bg-yellow-50 text-yellow-700 border border-yellow-200" : "hover:bg-gray-50"}`}>
                  <span>{cat}</span>
                  {category === cat && <Check size={20} className="text-yellow-600" />}
                </button>
              ))}
            </div>
          </MobileBottomSheet>

          <MobileBottomSheet isOpen={isMobileSortOpen} onClose={() => setIsMobileSortOpen(false)} title="Sort by">
            <div className="space-y-2">
              {sortOptions.map(opt => (
                <button key={opt.value} onClick={() => { setSortBy(opt.value); setIsMobileSortOpen(false); }}
                  className={`w-full text-left px-4 py-3 rounded-lg transition flex justify-between items-center ${sortBy === opt.value ? "bg-yellow-50 text-yellow-700" : "hover:bg-gray-50"}`}>
                  <span>{opt.label}</span>
                  {sortBy === opt.value && <Check size={20} className="text-yellow-600" />}
                </button>
              ))}
            </div>
          </MobileBottomSheet>

          <div className="hidden sm:block">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="text-gray-700 font-medium text-sm">Category</label>
                <select value={category} onChange={e => setCategory(e.target.value)}
                  className="w-full mt-2 border border-gray-300 rounded-md h-12 px-4 outline-none focus:border-yellow-500">
                  {categories.map(cat => <option key={cat}>{cat}</option>)}
                </select>
              </div>
              <div>
                <label className="text-gray-700 font-medium text-sm">Sort By</label>
                <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                  className="w-full mt-2 border border-gray-300 rounded-md h-12 px-4 outline-none focus:border-yellow-500">
                  {sortOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                </select>
              </div>
            </div>
            <div className="mt-5 text-center text-gray-600">
              Showing {sortedProducts.length} product{sortedProducts.length !== 1 ? "s" : ""}
            </div>
          </div>
        </div>

        {sortedProducts.length === 0 ? (
          <div className="text-center py-20"><p className="text-gray-500 text-lg">No products found.</p></div>
        ) : (
          <div className="max-w-[1450px] mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {sortedProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                curtainDone={curtainDone}
                selectedWeights={selectedWeights}
                cartQuantities={cartQuantities}
                onWeightSelect={handleWeightSelect}
                onAddToCart={handleAddToCart}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                onNavigate={(id) => navigate(`/product/${id}`)}
              />
            ))}
          </div>
        )}
      </div>

      <style>{`
        .hero-label { opacity: 0; transform: translateY(16px); transition: opacity 0.6s ease 0.15s, transform 0.6s ease 0.15s; }
        .hero-label-in { opacity: 1; transform: translateY(0); }

        .hero-title { opacity: 0; transform: translateY(40px) skewY(2deg); transition: opacity 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s, transform 0.7s cubic-bezier(0.22,1,0.36,1) 0.15s; }
        .hero-title-in { opacity: 1; transform: translateY(0) skewY(0deg); }

        .hero-sub { opacity: 0; transform: translateY(20px); transition: opacity 0.6s ease 0.2s, transform 0.6s ease 0.2s; }
        .hero-sub-in { opacity: 1; transform: translateY(0); }

        /* ── FILTER BAR ── */
        .filter-bar { opacity: 0; transform: translateY(30px); transition: opacity 0.55s ease 0.3s, transform 0.55s cubic-bezier(0.22,1,0.36,1) 0.3s; }
        .filter-bar-in { opacity: 1; transform: translateY(0); }

        /* ── PRODUCT CARDS ── */
        .product-card {
          opacity: 0;
          transform: translateY(50px) scale(0.95);
          animation: cardDrop 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
          transition: box-shadow 0.3s ease;
        }
        .product-card:hover {
          box-shadow: 0 20px 40px rgba(0,0,0,0.12);
        }
        /* Lift only the image area on hover, not the whole card — avoids fighting button press scale */
        .product-card .card-image-wrap {
          transition: transform 0.3s ease;
        }
        .product-card:hover .card-image-wrap {
          transform: translateY(-4px);
        }
        @keyframes cardDrop {
          from { opacity: 0; transform: translateY(50px) scale(0.95); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* ── MOBILE SHEET ── */
        @keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        .sheet-up { animation: sheetUp 0.32s cubic-bezier(0.22,1,0.36,1); }
      `}</style>
    </div>
  );
}