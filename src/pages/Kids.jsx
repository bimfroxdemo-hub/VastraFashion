import React, { useMemo, useState } from "react";
import { AiOutlineShoppingCart, AiOutlineHeart, AiOutlineSearch } from "react-icons/ai";

// Filters categories and sample names - KIDS (apparel & accessories)
const filterCategories = ["Tops", "Bottoms", "Shoes", "Accessories", "Outerwear", "Sleepwear", "Swimwear"];
const sampleNames = [
  "Onesie",
  "Ruffled Dress",
  "Playtime Tee",
  "Dungarees",
  "Hooded Towel",
  "Sneaker",
  "Raincoat",
  "Cardigan",
  "Pajama Set",
  "Sun Hat",
  "Slip-On Shoes",
  "Overalls",
  "Graphic Romper",
  "Knit Pullover",
  "Swim Trunks",
  "Sandal",
  "Tracksuit",
  "Leggings",
  "Zip-Up Hoodie",
  "Fleece Jacket",
  "School Shorts",
  "Skater Skirt",
  "Bucket Hat",
  "Baby Booties",
  "Thermal Set",
  "Windbreaker",
  "Dress Shoes",
  "Backpack",
  "Waterproof Boots",
  "Base Layer",
  "Sun Dress",
  "Muslin Wrap",
  "Buttoned Shirt",
  "Knit Beanie",
  "Socks Pack",
  "Lunch Bag",
];

const categories = ["Tops", "Bottoms", "Shoes", "Accessories", "Outerwear", "Sleepwear", "Swimwear"];
const sizes = ["6M", "12M", "2Y", "4Y", "6Y"];
const brands = ["KIDO", "TINY TREND", "LITTLE ROOTS", "PLAYLINE", "BUDDIES", "CUDDLE"];
const materials = ["Cotton", "Fleece", "Denim", "Jersey", "Bamboo"];
const colors = ["Pastel Pink", "Sky Blue", "Lemon", "Mint", "Neutral"];

// Create 36 kids-focused products. Images expected at /cloth/product1.png ... /cloth/product36.png
const products = [
  {
    id: 1,
    image: "https://i1-e.pinimg.com/1200x/9d/9a/62/9d9a629b6e1e374d455710d627a9bfc9.jpg",
    name: "Kids Casual T-Shirt",
    price: 499,
    priceLabel: "₹499",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "S",
    material: "Cotton",
    color: "Blue",
    description: "Soft cotton t-shirt for everyday comfort.",
  },
  {
    id: 2,
    image: "https://i.pinimg.com/736x/ec/28/b7/ec28b7bfa534772e8e2134d469243aea.jpg",
    name: "Kids Party Dress",
    price: 1299,
    priceLabel: "₹1299",
    brand: "BIMFROX",
    category: "Kids Dress",
    size: "M",
    material: "Silk",
    color: "Pink",
    description: "Beautiful dress for parties and functions.",
  },
  {
    id: 3,
    image: "https://i1-e.pinimg.com/736x/e9/c4/31/e9c4319b629c00bee614b196e8f3a5dd.jpg",
    name: "Kids Denim Jeans",
    price: 899,
    priceLabel: "₹899",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "M",
    material: "Denim",
    color: "Blue",
    description: "Durable denim jeans for kids.",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    name: "Kids Hoodie",
    price: 999,
    priceLabel: "₹999",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "L",
    material: "Cotton",
    color: "Grey",
    description: "Warm hoodie for winter comfort.",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1520974735194-58b6f45e8a0b",
    name: "Kids Shorts",
    price: 399,
    priceLabel: "₹399",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "S",
    material: "Cotton",
    color: "Black",
    description: "Lightweight shorts for summer wear.",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1520974735194-58b6f45e8a0b",
    name: "Kids Jacket",
    price: 1499,
    priceLabel: "₹1499",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "M",
    material: "Denim",
    color: "Blue",
    description: "Stylish jacket for kids.",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1520974735194-58b6f45e8a0b",
    name: "Kids Kurta Set",
    price: 1199,
    priceLabel: "₹1199",
    brand: "BIMFROX",
    category: "Kids Ethnic",
    size: "M",
    material: "Cotton",
    color: "White",
    description: "Traditional kurta for festive occasions.",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    name: "Kids Sweatshirt",
    price: 899,
    priceLabel: "₹899",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "L",
    material: "Cotton",
    color: "Yellow",
    description: "Comfortable sweatshirt for casual wear.",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1520975922203-b3a36a1b5e5a",
    name: "Kids Track Pants",
    price: 799,
    priceLabel: "₹799",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "M",
    material: "Polyester",
    color: "Black",
    description: "Perfect for sports and playtime.",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4",
    name: "Kids Frock",
    price: 1099,
    priceLabel: "₹1099",
    brand: "BIMFROX",
    category: "Kids Dress",
    size: "S",
    material: "Silk",
    color: "Red",
    description: "Stylish frock for kids.",
  },

  {
    id: 11,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    name: "Kids Printed Shirt",
    price: 699,
    priceLabel: "₹699",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "M",
    material: "Cotton",
    color: "White",
    description: "Printed shirt for trendy look.",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1520975922203-b3a36a1b5e5a",
    name: "Kids Jeans",
    price: 999,
    priceLabel: "₹999",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "L",
    material: "Denim",
    color: "Blue",
    description: "Comfortable jeans for daily wear.",
  },
  {
    id: 13,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    name: "Kids Winter Jacket",
    price: 1999,
    priceLabel: "₹1999",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "L",
    material: "Wool",
    color: "Black",
    description: "Warm jacket for winter.",
  },
  {
    id: 14,
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4",
    name: "Kids Party Wear",
    price: 1599,
    priceLabel: "₹1599",
    brand: "BIMFROX",
    category: "Kids Dress",
    size: "M",
    material: "Silk",
    color: "Pink",
    description: "Elegant party wear dress.",
  },
  {
    id: 15,
    image: "https://images.unsplash.com/photo-1520974735194-58b6f45e8a0b",
    name: "Kids Pajama Set",
    price: 799,
    priceLabel: "₹799",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "S",
    material: "Cotton",
    color: "Blue",
    description: "Comfortable nightwear set.",
  },
  {
    id: 16,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
    name: "Kids Polo T-Shirt",
    price: 699,
    priceLabel: "₹699",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "M",
    material: "Cotton",
    color: "Green",
    description: "Stylish polo t-shirt.",
  },
  {
    id: 17,
    image: "https://images.unsplash.com/photo-1520975922203-b3a36a1b5e5a",
    name: "Kids Joggers",
    price: 899,
    priceLabel: "₹899",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "M",
    material: "Cotton",
    color: "Grey",
    description: "Comfortable joggers for daily wear.",
  },
  {
    id: 18,
    image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4",
    name: "Kids Fancy Dress",
    price: 1399,
    priceLabel: "₹1399",
    brand: "BIMFROX",
    category: "Kids Dress",
    size: "L",
    material: "Silk",
    color: "Purple",
    description: "Fancy dress for events.",
  },
  {
    id: 19,
    image: "https://images.unsplash.com/photo-1516826957135-700dedea698c",
    name: "Kids Hoodie Jacket",
    price: 1299,
    priceLabel: "₹1299",
    brand: "BIMFROX",
    category: "Kids Top",
    size: "M",
    material: "Cotton",
    color: "Black",
    description: "Warm hoodie jacket.",
  },
  {
    id: 20,
    image: "https://images.unsplash.com/photo-1520974735194-58b6f45e8a0b",
    name: "Kids Shorts Set",
    price: 699,
    priceLabel: "₹699",
    brand: "BIMFROX",
    category: "Kids Bottom",
    size: "S",
    material: "Cotton",
    color: "Yellow",
    description: "Cool summer shorts set.",
  }
];

// Product Card
const ProductCard = ({ image, name, priceLabel, brand, description }) => (
  <article className="bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden flex flex-col">
    <div className="relative w-full pb-[75%] overflow-hidden"> {/* unified aspect ratio */}
      <img
        src={image}
        alt={name}
        onError={(e) => {
          e.currentTarget.src = "/cloth/placeholder.png";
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
        <h3 className="text-sm md:text-base font-semibold text-gray-800 dark:text-gray-100 line-clamp-2">{name}</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{description}</p>
        <div className="text-xs text-gray-400 mt-1">Brand: {brand}</div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-foreground">{priceLabel}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Inclusive of taxes</div>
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

// Sidebar Filters
const FiltersSidebar = ({ filters, setFilters, facetOptions }) => {
  const toggle = (field, value) => {
    setFilters((f) => {
      const next = { ...f };
      const set = new Set(next[field]);
      if (set.has(value)) set.delete(value);
      else set.add(value);
      next[field] = Array.from(set);
      return next;
    });
  };

  const setPriceMin = (v) => setFilters((f) => ({ ...f, minPrice: Number(v || 0) }));
  const setPriceMax = (v) => setFilters((f) => ({ ...f, maxPrice: Number(v || 99999) }));

  return (
    <aside className="w-full">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-4 shadow-sm h-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Filters</h2>
          <button
            className="text-sm text-gray-500 dark:text-gray-400"
            onClick={() =>
              setFilters({
                categories: [],
                sizes: [],
                brands: [],
                materials: [],
                colors: [],
                minPrice: 0,
                maxPrice: 99999,
                launchedIn: null,
              })
            }
          >
            Reset
          </button>
        </div>

        <div className="space-y-4 overflow-y-auto max-h-[70vh] pr-2">
          {/* Category */}
          <div>
            <div className="font-medium text-sm mb-2">Category</div>
            {facetOptions.categories.map((c) => (
              <label key={c} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(c)}
                  onChange={() => toggle("categories", c)}
                />
                <span>{c}</span>
              </label>
            ))}
          </div>

          {/* Size */}
          <div>
            <div className="font-medium text-sm mb-2">Size</div>
            <div className="flex flex-wrap gap-2">
              {facetOptions.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => toggle("sizes", s)}
                  className={`px-2 py-1 rounded text-sm ${filters.sizes.includes(s) ? "bg-foreground text-white" : "bg-white dark:bg-gray-900"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Brand */}
          <div>
            <div className="font-medium text-sm mb-2">Brand</div>
            {facetOptions.brands.map((b) => (
              <label key={b} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(b)}
                  onChange={() => toggle("brands", b)}
                />
                <span>{b}</span>
              </label>
            ))}
          </div>

          {/* Material */}
          <div>
            <div className="font-medium text-sm mb-2">Material</div>
            {facetOptions.materials.map((m) => (
              <label key={m} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={filters.materials.includes(m)}
                  onChange={() => toggle("materials", m)}
                />
                <span>{m}</span>
              </label>
            ))}
          </div>

          {/* Color */}
          <div>
            <div className="font-medium text-sm mb-2">Color</div>
            <div className="flex flex-wrap gap-2">
              {facetOptions.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => toggle("colors", c)}
                  className={`px-2 py-1 rounded text-sm ${filters.colors.includes(c) ? "bg-foreground text-white" : "bg-white dark:bg-gray-900"}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Price */}
          <div>
            <div className="font-medium text-sm mb-2">Price</div>
            <div className="flex gap-2">
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => setPriceMin(e.target.value)}
                className="w-1/2 rounded-md px-2 py-1 text-sm"
                placeholder="Min"
              />
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => setPriceMax(e.target.value)}
                className="w-1/2 rounded-md px-2 py-1 text-sm"
                placeholder="Max"
              />
            </div>
          </div>

          {/* Launched Year */}
          <div>
            <div className="font-medium text-sm mb-2">Launched In</div>
            <div className="flex flex-wrap gap-2">
              {[2020, 2021, 2022, 2023, 2024, 2025].map((yr) => (
                <button
                  key={yr}
                  onClick={() =>
                    setFilters((f) => ({
                      ...f,
                      launchedIn: f.launchedIn === yr ? null : yr,
                    }))
                  }
                  className={`px-2 py-1 rounded text-sm ${filters.launchedIn === yr ? "bg-foreground text-white" : "bg-white dark:bg-gray-900"}`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default function Kids() {
  const [filters, setFilters] = useState({
    categories: [],
    sizes: [],
    brands: [],
    materials: [],
    colors: [],
    minPrice: 0,
    maxPrice: 99999,
    launchedIn: null,
  });
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const facetOptions = useMemo(
    () => ({
      categories: Array.from(new Set(products.map((p) => p.category))),
      sizes: Array.from(new Set(products.map((p) => p.size))),
      brands: Array.from(new Set(products.map((p) => p.brand))),
      materials: Array.from(new Set(products.map((p) => p.material))),
      colors: Array.from(new Set(products.map((p) => p.color))),
    }),
    []
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (filters.categories.length && !filters.categories.includes(p.category)) return false;
      if (filters.sizes.length && !filters.sizes.includes(p.size)) return false;
      if (filters.brands.length && !filters.brands.includes(p.brand)) return false;
      if (filters.materials.length && !filters.materials.includes(p.material)) return false;
      if (filters.colors.length && !filters.colors.includes(p.color)) return false;
      if (filters.launchedIn && p.launchedIn !== filters.launchedIn) return false;
      if (p.price < Number(filters.minPrice || 0) || p.price > Number(filters.maxPrice || 99999)) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase()) && !p.brand.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });
  }, [filters, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  React.useEffect(() => setPage(1), [filters, query]);

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-800 dark:text-gray-100">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Kids — Shop All</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-xl">
              Curated kidswear and accessories — responsive and built with Tailwind.
            </p>
          </div>

          <div className="w-full sm:w-auto">
            <label htmlFor="search" className="sr-only">Search products</label>
            <div className="relative">
              <input
                id="search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full sm:w-72 pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <AiOutlineSearch className="w-5 h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
          {/* Collapsible Sidebar */}
          <div className="hidden lg:block">
            <details className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
              <summary className="cursor-pointer px-4 py-2 font-semibold text-gray-800 dark:text-gray-200">
                Show Filters
              </summary>
              <div className="p-2">
                <FiltersSidebar filters={filters} setFilters={setFilters} facetOptions={facetOptions} />
              </div>
            </details>
          </div>

          {/* Main content */}
          <div>
            {/* Mobile filters */}
            <div className="flex items-center justify-between mb-4 lg:hidden">
              <div className="text-sm text-gray-600">Showing {filtered.length} results</div>
              <details className="relative">
                <summary className="px-3 py-2 rounded-lg">Filters</summary>
                <div className="absolute right-0 mt-2 w-80 z-20">
                  <FiltersSidebar filters={filters} setFilters={setFilters} facetOptions={facetOptions} />
                </div>
              </details>
            </div>

            {/* product grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-2">
              {paginated.map((p) => (
                <div key={p.id} className="animate-fade-in">
                  <ProductCard {...p} />
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
              <div>
                Showing {(page - 1) * pageSize + 1}—{Math.min(page * pageSize, filtered.length)} of {filtered.length} products
              </div>

              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-1 rounded-lg bg-white dark:bg-gray-900"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                >
                  Prev
                </button>
                <div className="px-3 py-1 rounded-lg bg-white dark:bg-gray-900">
                  {page} / {totalPages}
                </div>
                <button
                  className="px-3 py-1 rounded-lg bg-white dark:bg-gray-900"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 dark:border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600 dark:text-gray-400">
          © {new Date().getFullYear()} Your Brand — All rights reserved.
        </div>
      </footer>
    </main>
  );
}
