import React, { useState, useEffect } from "react";
import { FaShoppingBag } from "react-icons/fa";
import hero1 from "/public/cloth/mainhero.png";
import hero2 from "/public/cloth/newarrival.png";
import hero3 from "/public/cloth/women1.png";
import hero4 from "/public/cloth/kidshero.png";

const images = [hero1, hero2, hero3, hero4];

const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);

  // Auto change hero every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full overflow-hidden bg-white font-sans -mt-[1px]">
      <div
        className="relative w-full transition-all duration-1000 ease-in-out"
        style={{ aspectRatio: "1520 / 288" }}
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out"
          style={{
            backgroundImage: `url(${images[currentImage]})`,
          }}
        >
        </div>

        {/* Text Section */}
        <div className="relative max-w-7xl mx-auto px-3 sm:px-6 md:px-10 h-full flex items-center justify-end">
          <div className="text-right max-w-sm sm:max-w-md animate-fadeIn origin-right">
            {/* Headline */}
            <div className="mb-1 sm:mb-2 md:mb-3">
              <h2
                className="font-semibold text-yellow-300 uppercase tracking-wider
                text-[clamp(0.55rem,1.2vw,1.1rem)] drop-shadow-[3px_3px_8px_rgba(0,0,0,0.9)]"
              >
                UPTO
              </h2>
              <h1
                className="font-serif font-extrabold text-yellow-400 leading-tight"
                style={{
                  fontSize: "clamp(1rem,2.5vw,2.8rem)",
                  textShadow:
                    "6px 6px 14px rgba(0,0,0,1), 3px 3px 10px rgba(0,0,0,0.8)",
                }}
              >
                75% OFF
              </h1>
            </div>

            {/* Subtext */}
            <p className="font-medium text-white/95 drop-shadow-[2px_2px_6px_rgba(0,0,0,0.7)] mb-2 text-[clamp(0.55rem,0.9vw,0.95rem)]">
              Vastra Fashion Sale
            </p>

            {/* CTA Button */}
            <button className="hidden lg:flex items-center gap-2 justify-center text-[clamp(0.7rem,1vw,1rem)] bg-[#1A1A1A] text-white px-5 py-2 rounded-full shadow-md transition-all duration-300 ml-auto hover:bg-[#C1A57B] hover:text-[#1A1A1A] hover:-translate-y-0.5 hover:scale-[1.03]">
              <FaShoppingBag className="text-sm group-hover:rotate-12 transition-transform duration-300" />
              Shop Now
            </button>
          </div>
        </div>

        {/* 🔵 Bullet Indicators */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-2">
          {images.map((_, index) => (
            <span
              key={index}
              className={`w-1 h-1 rounded-full transition-all duration-300 ${
                index === currentImage
                  ? "bg-gray-500 scale-110 shadow-[0_0_10px_rgba(255,255,0,0.8)]"
                  : "bg-white/50 hover:bg-white/80"
              }`}
            ></span>
          ))}
        </div>
      </div>

      {/* Fade Animation & Responsive Scaling */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(15px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }

        /* Tablet screens */
        @media (max-width: 1024px) {
          .text-right {
            transform: scale(1);
          }
        }

        /* Mobile optimization */
        @media (max-width: 768px) {
          .text-right {
            transform: scale(1);
            max-width: 85%;
            margin-left: auto;
          }
        }

        /* Small mobile */
        @media (max-width: 480px) {
          .text-right {
            transform: scale(0.95);
            max-width: 80%;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
