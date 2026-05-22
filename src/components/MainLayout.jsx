import React, { useState, useEffect, useRef } from "react";
import { Outlet, NavLink, useNavigate, Link } from "react-router-dom";
import { ShoppingCart, Search, X, Menu, Phone, Mail } from "lucide-react";
import { useCart } from "../context/CartContext";

const MainLayout = () => {
    const [searchValue, setSearchValue] = useState("");
    const [mobileMenu, setMobileMenu] = useState(false);
    const { totalCount } = useCart();
    const navigate = useNavigate();

    // Footer scroll-reveal ref
    const footerRef = useRef(null);
    const [footerVisible, setFooterVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setFooterVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.15 }
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const navClass = ({ isActive }) =>
        `nav-link-glow text-white font-semibold text-sm sm:text-base px-4 py-2 rounded-md transition duration-300 hover:bg-black/40 ${isActive ? "bg-black" : ""
        }`;

    return (
        <div className="w-full overflow-x-hidden font-inter flex flex-col min-h-screen">
            {/* ANIMATED HEADER */}
            <header className="animate-header-slide fixed top-0 left-0 w-full z-50 bg-gradient-to-br from-violet-500 to-indigo-500 shadow-md">
                <div className="max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-12">
                    {/* TOP HEADER */}
                    <div className="h-auto lg:h-[90px] flex items-center justify-between py-3">
                        {/* LOGO with float + hover spin */}
                        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
                            <img
                                src="https://cdn-icons-png.flaticon.com/512/3075/3075977.png"
                                alt="logo"
                                className="w-[50px] h-[50px] sm:w-[65px] sm:h-[65px] object-contain animate-logo-float logo-hover-spin"
                            />

                            {/* Hide title on mobile */}
                            <h2 className="hidden lg:block text-white font-bold text-[24px]">
                                sanjay bhagavanth Foods
                            </h2>
                        </div>

                        {/* DESKTOP NAV */}
                        <div className="hidden lg:flex items-center gap-4">
                            <nav className="flex items-center gap-2">
                                <NavLink to="/" className={navClass}>
                                    Home
                                </NavLink>
                                <NavLink to="/shop" className={navClass}>
                                    Shop
                                </NavLink>
                                <NavLink to="/contact" className={navClass}>
                                    Contact
                                </NavLink>
                            </nav>

                            {/* DESKTOP SEARCH with focus glow */}
                            <div className="search-glow relative flex items-center bg-white rounded-md overflow-hidden h-10 w-[220px]">
                                <Search size={18} className="ml-3 text-gray-500 shrink-0" />
                                <input
                                    type="text"
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    placeholder="Search products..."
                                    className="w-full h-full px-3 pr-8 text-sm outline-none bg-transparent text-black placeholder:text-gray-400"
                                />
                                {searchValue && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchValue("")}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800 transition-colors"
                                    >
                                        <X size={16} />
                                    </button>
                                )}
                            </div>

                            {/* DESKTOP CART with wiggle + pulse badge */}
                            <div
                                className="cart-hover-wiggle relative text-white cursor-pointer"
                                onClick={() => navigate("/cart")}
                            >
                                <ShoppingCart size={24} />
                                <span className="animate-badge-pulse absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                                    {totalCount}
                                </span>
                            </div>
                        </div>

                        {/* MOBILE HEADER */}
                        <div className="lg:hidden flex items-center gap-3">
                            {/* Search with glow */}
                            <div className="search-glow relative flex items-center bg-white rounded-md overflow-hidden h-9 w-[150px] sm:w-[180px]">
                                <Search size={16} className="ml-2 text-gray-500 shrink-0" />

                                <input
                                    type="text"
                                    value={searchValue}
                                    onChange={(e) => setSearchValue(e.target.value)}
                                    placeholder="Search..."
                                    className="w-full h-full pl-2 pr-6 text-sm outline-none bg-transparent text-black"
                                />

                                {searchValue && (
                                    <button
                                        type="button"
                                        onClick={() => setSearchValue("")}
                                        className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 flex items-center justify-center"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>

                            {/* Cart with wiggle */}
                            <div
                                className="cart-hover-wiggle relative text-white cursor-pointer"
                                onClick={() => navigate("/cart")}
                            >
                                <ShoppingCart size={24} />
                                <span className="animate-badge-pulse absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                                    {totalCount}
                                </span>
                            </div>

                            {/* Menu Toggle with rotate */}
                            <button
                                className="menu-btn-rotate text-white"
                                onClick={() => setMobileMenu(!mobileMenu)}
                            >
                                {mobileMenu ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>

                    {/* MOBILE MENU with slide animation */}
                    {mobileMenu && (
                        <div className="animate-mobile-menu lg:hidden pb-4">
                            <nav className="flex flex-col gap-2">
                                <NavLink
                                    to="/"
                                    className={({ isActive }) =>
                                        `animate-nav-item nav-link-glow text-white font-semibold text-sm sm:text-base px-4 py-2 rounded-md transition duration-300 hover:bg-black/40 ${isActive ? "bg-black" : ""}`
                                    }
                                    onClick={() => setMobileMenu(false)}
                                >
                                    Home
                                </NavLink>

                                <NavLink
                                    to="/shop"
                                    className={({ isActive }) =>
                                        `animate-nav-item nav-link-glow text-white font-semibold text-sm sm:text-base px-4 py-2 rounded-md transition duration-300 hover:bg-black/40 ${isActive ? "bg-black" : ""}`
                                    }
                                    onClick={() => setMobileMenu(false)}
                                >
                                    Shop
                                </NavLink>

                                <NavLink
                                    to="/contact"
                                    className={({ isActive }) =>
                                        `animate-nav-item nav-link-glow text-white font-semibold text-sm sm:text-base px-4 py-2 rounded-md transition duration-300 hover:bg-black/40 ${isActive ? "bg-black" : ""}`
                                    }
                                    onClick={() => setMobileMenu(false)}
                                >
                                    Contact
                                </NavLink>
                            </nav>
                        </div>
                    )}
                </div>
            </header>

            {/* PAGE CONTENT with fade-in */}
            <main className="flex-1 animate-page-enter">
                <Outlet />
            </main>

            {/* ANIMATED FOOTER */}
            <footer ref={footerRef} className="bg-[#1a1a1a] text-gray-300">
                <div className="max-w-[1920px] mx-auto px-6 sm:px-10 lg:px-16 pt-12 pb-6">
                    {/* Footer Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
                        {/* About */}
                        <div className={`footer-col ${footerVisible ? "visible" : ""}`}>
                            <h4 className="text-white font-bold text-lg mb-4">About</h4>
                            <p className="text-sm leading-relaxed text-gray-400">
                                Vennela's Family Foods brings you authentic homemade delicacies crafted with traditional recipes and love.
                            </p>
                            <div className="flex items-center gap-4 mt-5">
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon text-gray-400 hover:text-pink-400"
                                    aria-label="Instagram"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                                </a>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon text-gray-400 hover:text-blue-400"
                                    aria-label="Facebook"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                                </a>
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="social-icon text-gray-400 hover:text-red-400"
                                    aria-label="YouTube"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
                                </a>
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className={`footer-col ${footerVisible ? "visible" : ""}`}>
                            <h4 className="text-white font-bold text-lg mb-4">Quick Links</h4>
                            <ul className="space-y-2">
                                <li>
                                    <Link to="/" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/shop" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Shop
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/contact" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Contact
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        {/* Contact Information */}
                        <div className={`footer-col ${footerVisible ? "visible" : ""}`}>
                            <h4 className="text-white font-bold text-lg mb-4">Contact Information</h4>
                            <ul className="space-y-3">
                                <li className="flex items-center gap-3 group">
                                    <Phone size={16} className="text-amber-500 shrink-0 transition-transform duration-300 group-hover:scale-125" />
                                    <a href="tel:+919663319897" className="text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        +91 96633 19897
                                    </a>
                                </li>
                                <li className="flex items-center gap-3 group">
                                    <Mail size={16} className="text-amber-500 shrink-0 transition-transform duration-300 group-hover:scale-125" />
                                    <a href="mailto:vennelasfamilyfoods@gmail.com" className="text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        vennelasfamilyfoods@gmail.com
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Legal Links */}
                        <div className={`footer-col ${footerVisible ? "visible" : ""}`}>
                            <h4 className="text-white font-bold text-lg mb-4">Legal Links</h4>
                            <ul className="space-y-2">
                                <li>
                                    <a href="#" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Privacy Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Terms & Conditions
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Refund Policy
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="footer-link text-sm text-gray-400 hover:text-white transition-colors duration-300">
                                        Shipping Policy
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Animated Divider */}
                    <div className={`border-t border-gray-700 mt-10 pt-6 footer-divider ${footerVisible ? "visible" : ""}`}>
                        <p className={`text-center text-sm text-gray-500 footer-copyright ${footerVisible ? "visible" : ""}`}>
                            © {new Date().getFullYear()} Vennela's Family Foods. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default MainLayout;