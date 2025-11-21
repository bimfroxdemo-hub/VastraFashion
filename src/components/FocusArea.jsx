import React from "react";

const FocusArea = () => {
  return (
    <section className="relative w-screen h-screen overflow-hidden mb-10">
      {/* Responsive Image Wrapper */}
      <picture>
        <source srcSet="../../public/cloth/FocusMobile.png" media="(max-width: 639px)" />
        <source srcSet="../../public/cloth/FocusMobile.png" media="(max-width: 1023px)" />
        <source srcSet="../../public/cloth/Focuss.png" media="(min-width: 1024px)" />
        <img
          src="../../public/cloth/Focuss.png"
          alt="Focus Area"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      </picture>

      {/* Overlay for contrast */}
      <div className="absolute inset-0 bg-black/40 sm:bg-black/25 md:bg-black/20 lg:bg-black/10" />

      {/* Visible Modern Bottom Text for Mobile & Tablet */}
      <div className="absolute inset-x-0 bottom-10 flex justify-center lg:hidden animate-fadeUp">
        <div className="backdrop-blur-md bg-white/15 border border-white/20 px-6 py-3 rounded-2xl shadow-md flex flex-col-4 items-center">
          <h1 className="text-red-900 text-4xl sm:text-5xl font-extrabold tracking-widest drop-shadow-lg">
            VASTRA
          </h1>
          <p className="text-white/90 text-sm sm:text-base font-light tracking-[0.25em] uppercase mt-1">
            FASHION
          </p>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style>
        {`
          @keyframes fadeUp {
            0% { 
              opacity: 0; 
              transform: translateY(30px); 
            }
            100% { 
              opacity: 1; 
              transform: translateY(0); 
            }
          }
          .animate-fadeUp {
            animation: fadeUp 1.2s ease-out forwards;
          }
        `}
      </style>
    </section>
  );
};

export default FocusArea;
