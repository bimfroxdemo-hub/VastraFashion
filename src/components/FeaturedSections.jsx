/* eslint-disable no-unused-vars */

import React, { useRef, useEffect, useState } from "react";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, useAnimation, useInView } from "framer-motion";

const cards = [
  {
    id: 1,
    title: "For Men Who Define Their Own Style",
    subtitle: "Shop classic neutrals from 700+ celebrity approved brands",
    headerBg: "bg-[#0E0B0D]",
    headerTextColor: "text-white",
    image:
      "/cloth/men_grid.png",
    buttonText: "Explore Men Wear",
  },
  {
    id: 2,
    title: "For Women Who Own Every Moment",
    subtitle: "Your one-stop shop for the latest trends from labels, around the world",
    headerBg: "bg-[#87344A]",
    headerTextColor: "text-white",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1600&fit=crop",
    buttonText: "Explore Women Wear",
  },
  {
    id: 3,
    title: "Bold Styles for Brave Kids",
    subtitle: "Explore the latest kids collections from our most loved in house labels",
    headerBg: "bg-[#6F2F2F]",
    headerTextColor: "text-white",
    image: "/cloth/kids_wear.png",
    buttonText: "Explore Kids Wear",
  },
  {
    id: 4,
    title: "FOOT LOCKER",
    subtitle: "Step into comfort and style with top sneaker brands from across the globe",
    headerBg: "bg-[#1C1C1C]",
    headerTextColor: "text-white",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=1600&fit=crop",
    buttonText: "Explore Foot Locker",
  },
  {
    id: 5,
    title: "REVOLVE",
    subtitle: "Shop classic neutrals from 700+ celebrity approved brands",
    headerBg: "bg-[#0E0B0D]",
    headerTextColor: "text-white",
    image:
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1200&h=1600&fit=crop",
    buttonText: "Explore Revolve",
  },
];

// animation variants (no transformOrigin here)
const textVariants = {
  hidden: { rotateX: 90, opacity: 0 },
  visible: (delay = 0) => ({
    rotateX: 0,
    opacity: 1,
    transition: { duration: 0.6, delay, ease: "easeOut" },
  }),
};

// Card component: each card handles its own inView / controls
function Card({ c, index }) {
  const headerRef = React.useRef(null);
  const controls = useAnimation();
  const inView = useInView(headerRef, { margin: "0px", amount: 0.35 });

  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <article
      key={c.id}
      className="flex flex-col h-[550px] sm:h-[500px] lg:h-[600px] overflow-hidden shadow-md group border border-gray-100"
      aria-labelledby={`card-title-${c.id}`}
    >
      {/* Header (top block) */}
      <header
        className={`${c.headerBg} ${c.headerTextColor} p-5 sm:p-6 md:p-8 flex flex-col justify-center`}
        style={{ minHeight: "28%" }}
        ref={headerRef}
      >
        <motion.h3
          id={`card-title-${c.id}`}
          className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold leading-tight"
          variants={textVariants}
          initial="hidden"
          animate={controls}
          custom={0.05 + index * 0.04}
          style={{ transformOrigin: "top" }}
        >
          {c.title}
        </motion.h3>

        <motion.p
          className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base opacity-90"
          variants={textVariants}
          initial="hidden"
          animate={controls}
          custom={0.18 + index * 0.04}
          style={{ transformOrigin: "bottom" }}
        >
          {c.subtitle}
        </motion.p>
      </header>

      {/* Image area */}
      <div className="relative flex-1 overflow-hidden bg-gray-200">
        <div
          className="absolute inset-0 bg-center bg-cover transform transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${c.image})`,
          }}
          role="img"
          aria-label={c.title}
        />

        {/* Overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

        {/* CTA button */}
        <div className="absolute left-4 sm:left-6 bottom-4 sm:bottom-6">
          <button
            className={`flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-3 rounded-full text-xs sm:text-sm md:text-base transition-transform duration-200 transform hover:scale-105 ${
              c.headerBg === "bg-[#F5F5F5]" || c.headerBg === "bg-white"
                ? "bg-black text-white"
                : "bg-[#0b1720]/90 text-white"
            }`}
            aria-label={c.buttonText}
          >
            <span>{c.buttonText}</span>
            <FaArrowRight className="text-xs sm:text-sm" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedSections() {
  // scroll logic similar to CategoryCarousel
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const mdQuery = "(min-width: 768px)";
  const [isMdUp, setIsMdUp] = useState(
    typeof window !== "undefined" ? window.matchMedia(mdQuery).matches : false
  );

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

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    // compute a sensible scroll amount — roughly one card width plus gap
    // note: gap-4 (1rem) used in markup; we include a small extra to account for rounding
    const computedStyle = window.getComputedStyle(scrollRef.current);
    const gap = parseFloat(
      (computedStyle && computedStyle.gap) ? computedStyle.gap.replace('px','') : 16
    );

    const firstChild = scrollRef.current.firstElementChild;
    const cardWidth = firstChild
      ? firstChild.getBoundingClientRect().width
      : 360;

    const scrollAmount = cardWidth + (isNaN(gap) ? 16 : gap);

    scrollRef.current.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="pt-3 pb-10 md:pb-16 bg-white font-sans text-[#1A1A1A] relative">
      <div className="max-w-7xl mx-auto px-4 relative">
        {/* Left Arrow — show on all sizes when needed */}
        {showLeft && (
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="flex items-center justify-center absolute top-1/2 -translate-y-1/2 z-20
                       left-2 md:left-0
                       w-10 h-10 md:w-8 md:h-8
                       bg-white rounded-full border border-gray-200 shadow-md
                       hover:bg-gray-100 transition-all"
            style={{ transform: "translateY(-50%)" }}
          >
            <FaChevronLeft size={16} className="text-gray-700" />
          </button>
        )}

        {/* Scrollable Row */}
        <div
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory py-2 px-1 scrollbar-hide"
          ref={scrollRef}
          onScroll={checkScroll}
          role="list"
          style={{
            WebkitOverflowScrolling: "touch",
            msOverflowStyle: "none",
            scrollbarWidth: "none",
          }}
        >
          {cards.map((c, idx) => (
            <div
              key={c.id}
              role="listitem"
              // show 1 card on xs, 2 on sm/md, and 3 on lg+
              className="flex-shrink-0 snap-start w-full sm:w-1/2 lg:w-[29%]"
            >
              <Card c={c} index={idx} />
            </div>
          ))}
        </div>

        {/* Right Arrow — show on all sizes when needed */}
        {showRight && (
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="flex items-center justify-center absolute top-1/2 -translate-y-1/2 z-20
                       right-2 md:right-0
                       w-10 h-10 md:w-8 md:h-8
                       bg-white rounded-full border border-gray-200 shadow-md
                       hover:bg-gray-100 transition-all"
            style={{ transform: "translateY(-50%)" }}
          >
            <FaChevronRight size={16} className="text-gray-700" />
          </button>
        )}
      </div>
    </section>
  );
}
