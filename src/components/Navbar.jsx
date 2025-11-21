import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  FaSearch,
  FaCamera,
  FaUser,
  FaHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaChevronRight,
  FaChevronLeft,
} from 'react-icons/fa';

function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

const MOCK_PRODUCTS = [
  { id: 'p1', title: 'Blue Denim Jeans', brand: 'DenimCo', category: 'Men', price: 1999 },
  { id: 'p2', title: 'Pink Floral Kurti', brand: 'Vastra', category: 'Women', price: 899 },
  { id: 'p3', title: 'White Cotton Shirt', brand: 'ClassicWear', category: 'Men', price: 1299 },
  { id: 'p4', title: 'Kids Cartoon T-Shirt', brand: 'TinyTrend', category: 'Kids', price: 499 },
  { id: 'p5', title: 'Black Leather Belt', brand: 'Vastra', category: 'Accessories', price: 499 },
  { id: 'p6', title: 'Embroidered Kurti - Red', brand: 'Vastra', category: 'Women', price: 1499 },
  { id: 'p7', title: 'Slim Fit Chinos', brand: 'Urban', category: 'Men', price: 1599 },
  { id: 'p8', title: 'Summer Shorts', brand: 'Beachy', category: 'Kids', price: 399 },
  { id: 'p9', title: 'Printed Scarf', brand: 'Vastra', category: 'Accessories', price: 299 },
  { id: 'p10', title: 'Floral Maxi Dress', brand: 'Vastra', category: 'Women', price: 2199 },
];

async function mockSearch(query) {
  await new Promise((res) => setTimeout(res, 120));
  const q = (query || '').trim().toLowerCase();
  if (!q) return [];
  return MOCK_PRODUCTS.filter(
    (p) => p.title.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q)
  );
}

export function SearchResults() {
  const location = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(location.search);
  const q = params.get('q') || '';
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    (async () => {
      const res = await mockSearch(q);
      if (!mounted) return;
      setResults(res);
      setLoading(false);
    })();
    return () => (mounted = false);
  }, [q]);

  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h2 className="text-2xl font-semibold mb-4">Search results for "{q}"</h2>

      {loading && <div className="text-sm text-gray-500">Searching...</div>}

      {!loading && results.length === 0 && (
        <div className="text-gray-600">No products found. Try a different keyword.</div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {results.map((p) => (
          <div
            key={p.id}
            onClick={() => handleProductClick(p.id)}
            className="border rounded-lg p-4 hover:shadow-md transition bg-white cursor-pointer"
          >
            <div className="font-medium">{p.title}</div>
            <div className="text-xs text-gray-500">{p.brand} • {p.category}</div>
            <div className="mt-2 font-semibold">₹{p.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const navigate = useNavigate();
  const debouncedQuery = useDebounce(query, 300);
  const inputRef = useRef(null);
  const suggRef = useRef(null);

  const navLinks = [
    { name: 'Women', path: '/women' },
    { name: 'Men', path: '/men' },
    { name: 'Kids', path: '/kids' },
    { name: 'Home', path: '/' },
    { name: 'Brands', path: '/brands' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    // { name: 'AccountPage', path: '/account' },
  ];

  const offers = [
    '✨ Vastra Fashion Sale is Live Now! 🎁 Free Gift with Every Order! ✨',
    '🔥 Up to 50% off on Selected Westernwear — Limited Time! 🔥',
    '🌟 New Kurti Collection Just Dropped — Explore Now! 🌟',
    '💥 Buy 2 Get 1 Free on Select Accessories — Shop Today! 💥',
  ];

  const [offerIndex, setOfferIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const startTimer = () => {
    stopTimer();
    intervalRef.current = setInterval(() => {
      setOfferIndex((prev) => (prev + 1) % offers.length);
    }, 4000);
  };

  const stopTimer = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const goNext = () => {
    setOfferIndex((prev) => (prev + 1) % offers.length);
    startTimer();
  };

  const goPrev = () => {
    setOfferIndex((prev) => (prev - 1 + offers.length) % offers.length);
    startTimer();
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (!debouncedQuery.trim()) {
        if (mounted) setSuggestions([]);
        return;
      }
      const res = await mockSearch(debouncedQuery.trim());
      if (!mounted) return;
      setSuggestions(res.slice(0, 6));
      setShowSuggestions(true);
      setActiveIndex(-1);
    })();
    return () => (mounted = false);
  }, [debouncedQuery]);

  useEffect(() => {
    function onDoc(e) {
      if (
        suggRef.current &&
        !suggRef.current.contains(e.target) &&
        inputRef.current &&
        !inputRef.current.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  const submitSearch = () => {
    const q = query.trim();
    if (!q) return;
    navigate(`/search?q=${encodeURIComponent(q)}`);
    setShowSuggestions(false);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        navigate(`/product/${suggestions[activeIndex].id}`);
        setShowSuggestions(false);
        return;
      }
      submitSearch();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
      setShowSuggestions(true);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const onSelectSuggestion = (s) => {
    navigate(`/product/${s.id}`);
    setShowSuggestions(false);
    setQuery('');
  };

  return (
    <>
      <div className="bg-gradient-to-r from-pink-600 via-red-500 to-yellow-500 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-4">
          <button onClick={goPrev} className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition">
            <FaChevronLeft />
          </button>

          <div className="text-sm md:text-base font-medium text-center truncate w-full max-w-[80vw] md:max-w-[60vw]">
            {offers[offerIndex]}
          </div>

          <button onClick={goNext} className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition">
            <FaChevronRight />
          </button>
        </div>
      </div>

      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button className="md:hidden p-2 text-gray-700" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
            </button>

            <div className="flex-shrink-0">
              <Link to="/" className="text-2xl md:text-3xl font-bold text-gray-800">
                Vastra Fashion
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map(({ name, path }) => (
                <Link
                  key={name}
                  to={path}
                  className="relative text-sm font-medium text-gray-700 hover:text-pink-600 transition-colors duration-300 after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-pink-600 after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  {name}
                </Link>
              ))}
            </div>

            {/* Search + Icons */}
            <div className="flex items-center gap-3 md:gap-5">
              <div className="hidden md:flex items-center bg-gray-100 rounded-full px-3 py-1 w-72 relative">
                <button onClick={submitSearch} className="mr-2 p-1" aria-label="search-button">
                  <FaSearch size={16} className="text-gray-500" />
                </button>

                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Search for jeans, kurti, shirts…"
                  className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-500"
                  onFocus={() => debouncedQuery && setShowSuggestions(true)}
                />

                <FaCamera size={16} className="text-gray-500 ml-2 cursor-pointer" />

                {showSuggestions && suggestions.length > 0 && (
                  <div ref={suggRef} className="absolute left-2 right-2 top-full mt-2 bg-white border rounded-lg shadow-lg z-50 overflow-hidden">
                    {suggestions.map((s, idx) => (
                      <button
                        key={s.id}
                        onClick={() => onSelectSuggestion(s)}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`w-full text-left px-3 py-2 hover:bg-gray-50 flex justify-between items-center ${idx === activeIndex ? 'bg-gray-50' : ''}`}
                      >
                        <div>
                          <div className="font-medium text-sm">{s.title}</div>
                          <div className="text-xs text-gray-500">{s.brand}</div>
                        </div>
                        <div className="text-sm font-semibold">₹{s.price}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* User hidden on small screens */}
              <Link to="/account" className="hidden md:block text-gray-700 hover:text-pink-600 transition" aria-label="account-link">
                <FaUser size={18} />
              </Link>

              <Link to="/wishlist" className="text-gray-700 hover:text-pink-600 transition" aria-label="wishlist-link">
                <FaHeart size={18} />
              </Link>

              <Link to="/cart" className="relative text-gray-700 hover:text-pink-600 transition" aria-label="cart-link">
                <div className="relative flex items-center justify-center w-10 h-10 md:w-8 md:h-8 rounded-full bg-pink-50 hover:bg-pink-100 transition">
                  <FaShoppingBag size={22} />
                  <span className="absolute -top-1 -right-1 bg-yellow-600 text-white text-[10px] md:text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold shadow-md">
                    0
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Mobile search (icons are already present in header; user icon hidden on small) */}
          <div className="md:hidden py-2">
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2 w-full relative">
              <button onClick={submitSearch} className="mr-2">
                <FaSearch size={16} className="text-gray-500" />
              </button>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search for products, styles, brands…"
                className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-500"
              />

              <FaCamera size={16} className="text-gray-500 ml-2 cursor-pointer" />

              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-4 right-4 top-full mt-2 bg-white border rounded-lg shadow-lg z-50 overflow-hidden">
                  {suggestions.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => onSelectSuggestion(s)}
                      className="w-full text-left px-3 py-2 hover:bg-gray-50 flex justify-between items-center"
                    >
                      <div>
                        <div className="font-medium text-sm">{s.title}</div>
                        <div className="text-xs text-gray-500">{s.brand}</div>
                      </div>
                      <div className="text-sm font-semibold">₹{s.price}</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden pb-4 animate-slide-in">
              <div className="flex flex-col space-y-3">
                {navLinks.map(({ name, path }) => (
                  <Link
                    key={name}
                    to={path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-gray-700 hover:text-pink-600 transition-colors py-2 border-b border-gray-100"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
}
