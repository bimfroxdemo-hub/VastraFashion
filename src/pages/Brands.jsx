import React, { useMemo, useState } from "react";
import { AiOutlineShoppingCart, AiOutlineHeart } from "react-icons/ai";

const brandList = [
  { name: "ZARA", slug: "zara", logo: "/brands/Zara.png" },
  { name: "H&M", slug: "hm", logo: "/brands/h&m.png" },
  { name: "UNIQLO", slug: "uniqlo", logo: "/brands/uniqlo.png" },
  { name: "NIKE", slug: "nike", logo: "/brands/nike.png" },
    { name: "PUMA", slug: "puma", logo: "/brands/Puma.png" },
  { name: "ADIDAS", slug: "adidas", logo: "/brands/adidas.png" },
  { name: "GUCCI", slug: "gucci", logo: "/brands/guccii.png" },
  { name: "PRADA", slug: "prada", logo: "/brands/pradai.png" },
  { name: "LOUIS VUITTON", slug: "lv", logo: "/brands/louis.png" },
  { name: "CHARLES & KEITH", slug: "ck", logo: "/brands/charles.png" },
  // Indian brands
  { name: "FABINDIA", slug: "fabindia", logo: "/brands/fabIndia.png" },
  { name: "BIBA", slug: "biba", logo: "/brands/biba.png" },
  { name: "VAN HEUSEN", slug: "vanheusen", logo: "/brands/vanheusen.png" },
  { name: "PETER ENGLAND", slug: "peterengland", logo: "/brands/peter.png" },
  { name: "MANYAVAR", slug: "manyavar", logo: "/brands/manyavar.png" },
  { name: "RAYMOND", slug: "raymond", logo: "/brands/rrcc.png" },
  { name: "AJIO", slug: "ajio", logo: "/brands/ajiooo.png" },
  { name: "MOTHERCARE", slug: "mothercare", logo: "/brands/mothercare.png" },
];

const sampleNames = [
  "Classic Shirt",
  "Casual Tee",
  "Denim Jacket",
  "Chinos",
  "Sneakers",
  "Crossbody Bag",
  "Summer Dress",
  "Hoodie",
  "Formal Trousers",
  "Wrap Skirt",
];

const products = brandList.flatMap((brand, bi) =>
  Array.from({ length: 8 }).map((_, j) => {
    const idx = (bi * 8 + j) % sampleNames.length;
    const price = 25 + ((bi + j) % 12) * 5;
    return {
      id: `${brand.slug}-${j + 1}`,
      image: `/cloth/product-${bi + 1}-${j + 1}.png`,
      name: `${brand.name} ${sampleNames[idx]} ${j + 1}`,
      price: price,
      priceLabel: `$${price} ${j % 3 === 0 ? "• Sale" : ""}`,
      brand: brand.name,
      description: `${sampleNames[idx]} by ${brand.name} — crafted with quality.`,
      sku: `${brand.slug.toUpperCase().slice(0, 3)}-${1000 + bi * 8 + j}`,
    };
  })
);

const ProductCard = ({ image, name, priceLabel, brand, description }) => (
  <article className="bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden flex flex-col rounded-2xl">
    <div className="relative w-full pb-[75%] overflow-hidden">
      <img
        src={image}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = "/cloth/about.png";
        }}
        className="absolute inset-0 w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
        loading="lazy"
      />
      <button
        aria-label={`Add ${name} to wishlist`}
        className="absolute top-3 right-3 p-2 rounded-lg bg-white/90 dark:bg-gray-800/70 hover:bg-white dark:hover:bg-gray-700 transition"
      >
        <AiOutlineHeart className="w-5 h-5" />
      </button>
    </div>

    <div className="p-4 flex-1 flex flex-col justify-between">
      <div>
        <h3 className="text-sm md:text-base font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">
          {name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
          {description}
        </p>
        <div className="text-xs text-gray-400 mt-1">Brand: {brand}</div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-foreground">
            {priceLabel}
          </div>
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Inclusive of taxes
          </div>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-foreground text-white text-sm font-medium hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-400"
          aria-label={`Add ${name} to cart`}
        >
          <AiOutlineShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>
    </div>
  </article>
);

const BrandCard = ({ brand, onClick }) => (
  <button
    onClick={() => onClick(brand)}
    className="group bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg flex flex-col items-center justify-center text-center transition transform hover:-translate-y-1 overflow-hidden"
    aria-label={`Open ${brand.name} products`}
  >
    <div className="w-full h-52 sm:h-64 flex items-center justify-center bg-gray-100 dark:bg-gray-800 overflow-hidden">
      <img
        src={brand.logo}
        alt={brand.name}
        onError={(e) => {
          e.currentTarget.src = "/brands/placeholder.png";
        }}
        className="w-full h-full object-cover"
      />
    </div>
    <div className="py-3 text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">
      {brand.name}
    </div>
  </button>
);

export default function Brands() {
  const [selectedBrand, setSelectedBrand] = useState(null);

  const brandProducts = useMemo(() => {
    if (!selectedBrand) return [];
    return products.filter((p) => p.brand === selectedBrand.name);
  }, [selectedBrand]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Brands — Shop by Brand
            </h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-xl">
              Choose a brand (Indian or international) and browse the curated
              collection.
            </p>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {!selectedBrand ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {brandList.map((b) => (
              <BrandCard key={b.slug} brand={b} onClick={setSelectedBrand} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <img
                    src={selectedBrand.logo}
                    alt={selectedBrand.name}
                    onError={(e) =>
                      (e.currentTarget.src = "/brands/placeholder.png")
                    }
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">
                    {selectedBrand.name}
                  </h2>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    Showing {brandProducts.length} items
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-2 rounded-lg bg-white dark:bg-gray-800"
                  onClick={() => setSelectedBrand(null)}
                >
                  Back to brands
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {brandProducts.map((p) => (
                <ProductCard key={p.id} {...p} />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Your Brand — All rights reserved.
        </div>
      </footer> */}
    </main>
  );
}
