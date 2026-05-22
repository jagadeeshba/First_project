// pages/AddToCart.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function AddToCart() {
  const { cartItems, updateQuantity, removeItem, subtotal } = useCart();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);
  const [removingKeys, setRemovingKeys] = useState(new Set());

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 30);
    return () => clearTimeout(t);
  }, []);

  const handleRemove = (key) => {
    setRemovingKeys(prev => new Set([...prev, key]));
    setTimeout(() => removeItem(key), 380);
  };

  if (cartItems.length === 0) {
    return (
      <div className={`min-h-screen bg-[#f5f5f5] pt-[100px] lg:pt-[120px] flex flex-col items-center justify-center gap-5 px-4 empty-state ${mounted ? "empty-state-in" : ""}`}>
        <div className="empty-icon"><ShoppingBag size={72} className="text-gray-300" /></div>
        <h2 className="empty-text text-2xl font-bold text-gray-600">Your cart is empty</h2>
        <p className="empty-sub text-gray-400">Add some delicious items from our shop!</p>
        <button onClick={() => navigate("/shop")}
          className="empty-btn mt-2 bg-yellow-400 hover:bg-yellow-500 text-white font-semibold px-8 py-3 rounded-lg transition hover:-translate-y-0.5 hover:shadow-lg">
          Browse Shop
        </button>

        <style>{`
          .empty-state > * { opacity: 0; transform: translateY(24px); }
          .empty-state-in .empty-icon  { animation: riseUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.1s forwards; }
          .empty-state-in .empty-text  { animation: riseUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.2s forwards; }
          .empty-state-in .empty-sub   { animation: riseUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.28s forwards; }
          .empty-state-in .empty-btn   { animation: riseUp 0.55s cubic-bezier(0.22,1,0.36,1) 0.36s forwards; }
          @keyframes riseUp { to { opacity: 1; transform: translateY(0); } }
        `}</style>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#f5f5f5] overflow-x-hidden">

      {/* ── CURTAIN: top-down reveal ── */}
      <div className={`cart-curtain ${mounted ? "cart-curtain-out" : ""}`} />

      <div className="pt-[90px] lg:pt-[110px] pb-16 px-4 sm:px-6 lg:px-10">
        <div className="max-w-[1100px] mx-auto">

          {/* Header */}
          <div className={`cart-header flex items-center gap-3 mb-8 ${mounted ? "cart-header-in" : ""}`}>
            <button onClick={() => navigate("/shop")} className="text-gray-500 hover:text-yellow-600 transition">
              <ArrowLeft size={22} />
            </button>
            <h1 className="text-[28px] sm:text-[36px] font-black text-gray-900">
              Shopping Cart
              <span className="ml-3 text-lg font-normal text-gray-400">({cartItems.length} item{cartItems.length !== 1 ? "s" : ""})</span>
            </h1>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">

            {/* CART ITEMS */}
            <div className="flex-1 flex flex-col gap-4">
              {cartItems.map((item, index) => {
                const isRemoving = removingKeys.has(item.key);
                return (
                  <div key={item.key}
                    className={`cart-item bg-white rounded-xl shadow-sm p-4 flex items-center gap-4 ${mounted ? "cart-item-in" : ""} ${isRemoving ? "cart-item-out" : ""}`}
                    style={{ animationDelay: `${0.55 + index * 0.07}s`, transitionDelay: isRemoving ? "0s" : undefined }}>

                    {/* Image with zoom hover */}
                    <div className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] shrink-0 rounded-lg overflow-hidden bg-gray-100">
                      <img src={item.image} alt={item.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-800 text-base sm:text-lg truncate">{item.name}</h3>
                      <p className="text-sm text-gray-400 mt-0.5">{item.weight}</p>
                      <p className="text-green-600 font-bold text-lg mt-1">₹{item.price}</p>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-3 shrink-0">
                      <div className="flex items-center">
                        <button onClick={() => updateQuantity(item.key, -1)}
                          className="w-8 h-8 border border-gray-300 rounded-l-md flex items-center justify-center text-gray-600 hover:bg-gray-100 transition font-medium">−</button>
                        <span className="w-10 h-8 border-t border-b border-gray-300 flex items-center justify-center text-sm font-bold text-gray-800">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.key, 1)}
                          className="w-8 h-8 border border-gray-300 rounded-r-md flex items-center justify-center text-gray-600 hover:bg-gray-100 transition font-medium">+</button>
                      </div>
                      <button onClick={() => handleRemove(item.key)}
                        className="text-red-400 hover:text-red-600 hover:scale-110 transition-all duration-200 p-1">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ORDER SUMMARY — slides in from right */}
            <div className={`lg:w-[340px] shrink-0 cart-summary ${mounted ? "cart-summary-in" : ""}`}>
              <div className="bg-white rounded-xl shadow-sm p-6 sticky top-[120px]">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Order Summary</h2>

                <div className="flex justify-between text-gray-600 mb-3">
                  <span>Subtotal</span>
                  <span className="tabular-nums">₹{subtotal}</span>
                </div>
                <div className="border-t border-gray-100 my-4" />
                <div className="flex justify-between font-bold text-gray-900 text-lg">
                  <span>Total</span>
                  <span className="text-green-600 tabular-nums">₹{subtotal}</span>
                </div>

                <button className="mt-6 w-full h-[52px] bg-red-500 hover:bg-red-600 text-white font-bold rounded-lg transition-all duration-300 active:scale-[0.97] hover:-translate-y-0.5 hover:shadow-lg flex items-center justify-center gap-2">
                  Checkout with Love 🧡
                </button>

                <button onClick={() => navigate("/shop")}
                  className="mt-3 w-full h-[44px] border border-gray-300 text-gray-600 hover:border-yellow-400 hover:text-yellow-600 font-medium rounded-lg transition text-sm flex items-center justify-center gap-2">
                  <ArrowLeft size={16} /> Continue Shopping
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`

        .cart-header { opacity: 0; transform: translateY(-20px); transition: opacity 0.5s ease 0.38s, transform 0.5s cubic-bezier(0.22,1,0.36,1) 0.78s; }
        .cart-header-in { opacity: 1; transform: translateY(0); }

        .cart-item {
          opacity: 0;
          transform: translateX(-60px);
          transition: box-shadow 0.25s ease, transform 0.25s ease;
        }
        .cart-item-in {
          animation: flyInLeft 0.55s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .cart-item:hover {
          box-shadow: 0 8px 24px rgba(0,0,0,0.09);
          transform: translateX(4px);
        }
        @keyframes flyInLeft {
          from { opacity: 0; transform: translateX(-60px); }
          to   { opacity: 1; transform: translateX(0); }
        }

        /* Item removal animation */
        .cart-item-out {
          animation: flyOutRight 0.38s cubic-bezier(0.55, 0, 1, 0.45) forwards !important;
        }
        @keyframes flyOutRight {
          to { opacity: 0; transform: translateX(80px) scale(0.95); }
        }
        .cart-summary { opacity: 0; transform: translateX(60px); transition: opacity 0.6s ease 0.7s, transform 0.6s cubic-bezier(0.22,1,0.36,1) 0.7s; }
        .cart-summary-in { opacity: 1; transform: translateX(0); }
      `}</style>
    </div>
  );
}