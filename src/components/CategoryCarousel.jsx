// CategoryCarousel.jsx
import React, { useRef, useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const categories = [
  { name: "Westernwear", image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop" },
  { name: "Indianwear", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&h=500&fit=crop" },
  { name: "Men", image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&h=500&fit=crop" },
  { name: "Footwear", image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400&h=500&fit=crop" },
  { name: "Lingerie", image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=400&h=500&fit=crop" },
  { name: "Activewear", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&h=500&fit=crop" },
  { name: "Kids", image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=500&fit=crop" },
  { name: "Bags", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=500&fit=crop" },
  { name: "Jewellery", image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop" },
  { name: "Sneakers", image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400&h=500&fit=crop" },
  { name: "Watch", image: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=60&w=600" },
  { name: "Sunglasses", image: "https://images.unsplash.com/photo-1502139214984-8d6a7f3f0d9a?w=400&h=500&fit=crop" },
];

const mdQuery = "(min-width: 768px)";

const CategoryCarousel = () => {
  const scrollRef = useRef(null);
  const containerRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);
  const [isMdUp, setIsMdUp] = useState(typeof window !== "undefined" ? window.matchMedia(mdQuery).matches : false);
  const [justifyCenter, setJustifyCenter] = useState(false);

  // Update isMdUp on resize / orientation change
  useEffect(() => {
    const mq = window.matchMedia(mdQuery);
    const handler = (e) => setIsMdUp(e.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler);
    setIsMdUp(mq.matches);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", handler);
      else mq.removeListener(handler);
    };
  }, []);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setShowLeft(scrollLeft > 5);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  // Center carousel items if total width < container width (lg/xl)
  const checkCentering = () => {
    const el = scrollRef.current;
    const container = containerRef.current;
    if (!el || !container) return;
    setJustifyCenter(el.scrollWidth <= container.clientWidth);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    checkCentering();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", () => {
      checkScroll();
      checkCentering();
    });
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const amount = Math.round((scrollRef.current.clientWidth || 300) * 0.7);
    scrollRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-2 bg-white font-sans relative">
      <div className="w-full px-4">
        {/* Centered inner container */}
        <div ref={containerRef} className="relative max-w-screen-xl mx-auto flex items-center">
          {/* Left Arrow */}
          {isMdUp && showLeft && (
            <button
              onClick={() => scroll("left")}
              aria-label="Scroll left"
              className="flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 z-10 
                         w-8 h-8 bg-white rounded-full border border-gray-200 shadow-md 
                         hover:bg-gray-100 transition-all"
              style={{ transform: "translateY(-50%)", marginLeft: 6 }}
            >
              <FaChevronLeft size={14} className="text-gray-700" />
            </button>
          )}

          {/* Scrollable Items */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className={`flex gap-2 overflow-x-auto snap-x snap-mandatory py-2 px-1 scrollbar-hide items-start w-full transition-all duration-300 ${
              justifyCenter ? "justify-center" : "justify-start"
            }`}
            style={{
              WebkitOverflowScrolling: "touch",
              msOverflowStyle: "none",
              scrollbarWidth: "none",
            }}
          >
            {categories.map((c, i) => (
              <div
                key={i}
                className="flex-shrink-0 snap-start text-center cursor-pointer select-none 
                flex flex-col items-center w-[90px] sm:w-[110px] md:w-[130px]"
              >
                <div
                  className="bg-white rounded-sm border border-gray-100 overflow-hidden 
                  flex items-center justify-center 
                  w-full h-[90px] sm:h-[110px] md:h-[130px]"
                >
                  <img
                    src={c.image}
                    alt={c.name || `category-${i}`}
                    className="w-full h-full object-cover"
                    draggable={false}
                    loading="lazy"
                  />
                </div>
                <p
                  className="mt-2 text-center font-serif text-[#111827] leading-tight"
                  style={{ fontSize: "clamp(0.6rem, 0.9vw, 0.9rem)" }}
                >
                  {c.name}
                </p>
              </div>
            ))}
          </div>

          {/* Right Arrow */}
          {isMdUp && showRight && (
            <button
              onClick={() => scroll("right")}
              aria-label="Scroll right"
              className="flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 z-10 
                         w-8 h-8 bg-white rounded-full border border-gray-200 shadow-md 
                         hover:bg-gray-100 transition-all"
              style={{ transform: "translateY(-50%)", marginRight: 6 }}
            >
              <FaChevronRight size={14} className="text-gray-700" />
            </button>
          )}
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default CategoryCarousel;
