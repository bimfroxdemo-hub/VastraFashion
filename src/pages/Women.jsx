import React, { useMemo, useState } from "react";
import { AiOutlineShoppingCart, AiOutlineHeart, AiOutlineSearch } from "react-icons/ai";

// Filters categories and sample names
const filterCategories = ["Category", "Size", "Brand", "Price", "Material", "Color"];
const sampleNames = [
  "Leather Handbag",
  "Cashmere Sweater",
  "Platform Heels",
  "Gemstone Necklace",
  "Silk Scarf",
  "Designer Sunglasses",
  "Structured Shoulder Bag",
  "Merino Turtleneck",
  "Kitten Heel Pumps",
  "Suede Ankle Boots",
  "Pleated Midi Skirt",
  "Denim Jacket",
  "Tailored Blazer",
  "Wrap Dress",
  "Statement Earrings",
  "Beaded Clutch",
  "Wool Overcoat",
  "Quilted Vest",
  "Ballet Flats",
  "Faux Fur Stole",
  "Ribbed Cardigan",
  "Cargo Trousers",
  "Sequin Top",
  "Pleated Trousers",
  "Canvas Tote",
  "Belted Trench",
  "Slide Sandals",
  "Cashmere Socks",
  "Puffer Jacket",
  "Mini Crossbody",
  "Linen Shirt",
  "Satin Slip Skirt",
  "Cropped Hoodie",
  "Utility Jacket",
  "Raffia Hat",
  "Twill Chinos",
];

const categories = ["Bags", "Knitwear", "Shoes", "Jewelry", "Accessories", "Outerwear", "Tops", "Bottoms"];
const sizes = ["XS", "S", "M", "L", "XL"];
const brands = ["LUXE", "ELEGANCE", "CHIC", "BIJOUX", "SOLAIRE", "MODA"];
const materials = ["Leather", "Wool", "Silk", "Cotton", "Suede"];
const colors = ["Beige", "Black", "Rose", "Navy", "White"];

// Create 36 distinct products. Images are expected at /cloth/product1.png ... /cloth/product36.png
const products = [
  {
    id: 1,
    image: "https://i1-e.pinimg.com/1200x/3b/fa/b5/3bfab5a59e36a5256377dcc78e44f7ee.jpg",
    name: "Floral Summer Dress",
    price: 1299,
    priceLabel: "₹1299",
    brand: "BIMFROX",
    category: "Women Dress",
    size: "M",
    material: "Cotton",
    color: "Red",
    description: "Lightweight floral summer dress perfect for casual outings.",
  },
  {
    id: 2,
    image: "https://i1-e.pinimg.com/1200x/a0/c5/e5/a0c5e5b1ededb0788eb1d748d30bf9d1.jpg",
    name: "Elegant Party Gown",
    price: 2499,
    priceLabel: "₹2499",
    brand: "BIMFROX",
    category: "Women Dress",
    size: "L",
    material: "Silk",
    color: "Black",
    description: "Stylish evening gown for parties and special occasions.",
  },
  {
    id: 3,
    image: "https://i1-e.pinimg.com/1200x/a2/b8/cd/a2b8cd19904134a07aeda425c142d1aa.jpg",
    name: "Cotton Kurti",
    price: 899,
    priceLabel: "₹899",
    brand: "BIMFROX",
    category: "Women Ethnic",
    size: "S",
    material: "Cotton",
    color: "White",
    description: "Comfortable cotton kurti for daily wear.",
  },
  {
    id: 4,
    image: "https://i1-e.pinimg.com/1200x/ed/fd/87/edfd87b3c39cb2ec74592b0315c7915a.jpg",
    name: "Denim Jacket",
    price: 1799,
    priceLabel: "₹1799",
    brand: "BIMFROX",
    category: "Women Top",
    size: "M",
    material: "Denim",
    color: "Blue",
    description: "Trendy denim jacket for modern styling.",
  },
  {
    id: 5,
    image: "https://i.pinimg.com/736x/f2/0e/bb/f20ebb69b3d82950f45fd7df4f4737ab.jpg",
    name: "High Waist Jeans",
    price: 1399,
    priceLabel: "₹1399",
    brand: "BIMFROX",
    category: "Women Bottom",
    size: "M",
    material: "Denim",
    color: "Blue",
    description: "Comfortable high waist jeans with perfect fitting.",
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/e3/59/af/e359af68420f4f62a2e5f599759a4148.jpg",  
    name: "Summer Outfit",
    price: 1199,
    priceLabel: "₹1199",
    brand: "BIMFROX",
    category: "Women Top",
    size: "S",
    material: "Silk",
    color: "White",
    description: "Elegant silk blouse for a sophisticated look.",
  },  
  {
    id: 7,
    image: "https://i.pinimg.com/736x/65/cc/25/65cc25979a4e6de52748fa680e4cd16d.jpg",  
    name: "sophistication",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category: "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.",   

  },
  {
    id: 8,  
    image: "https://i.pinimg.com/736x/f5/6e/31/f56e31e15920f9fd3a37f57aa99c7403.jpg",  
    name: "Chic Look",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category  : "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 9,  
    image: "https://i1-e.pinimg.com/1200x/c9/d5/06/c9d506f781eb94d1ccb7f4ffeceee460.jpg",  
    name: "Elegante Franse",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",   
    category: "Women Top",
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 10, 
    image: "https://i.pinimg.com/736x/bf/54/fb/bf54fba95f457b56c287b4343a502da7.jpg",  
    name: "corporate",  
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX", 
    category: "Women Top",
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/e3/59/af/e359af68420f4f62a2e5f599759a4148.jpg",  
    name: "Summer Outfit",
    price: 1199,
    priceLabel: "₹1199",
    brand: "BIMFROX",
    category: "Women Top",
    size: "S",
    material: "Silk",
    color: "White",
    description: "Elegant silk blouse for a sophisticated look.",
  },  
  {
    id: 7,
    image: "https://i.pinimg.com/736x/65/cc/25/65cc25979a4e6de52748fa680e4cd16d.jpg",  
    name: "sophistication",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category: "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.",   

  },
  {
    id: 8,  
    image: "https://i.pinimg.com/736x/f5/6e/31/f56e31e15920f9fd3a37f57aa99c7403.jpg",  
    name: "Chic Look",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category  : "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 9,  
    image: "https://i1-e.pinimg.com/1200x/c9/d5/06/c9d506f781eb94d1ccb7f4ffeceee460.jpg",  
    name: "Elegante Franse",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",   
    category: "Women Top",
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 6,
    image: "https://i.pinimg.com/736x/e3/59/af/e359af68420f4f62a2e5f599759a4148.jpg",  
    name: "Summer Outfit",
    price: 1199,
    priceLabel: "₹1199",
    brand: "BIMFROX",
    category: "Women Top",
    size: "S",
    material: "Silk",
    color: "White",
    description: "Elegant silk blouse for a sophisticated look.",
  },  
  {
    id: 7,
    image: "https://i.pinimg.com/736x/65/cc/25/65cc25979a4e6de52748fa680e4cd16d.jpg",  
    name: "sophistication",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category: "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.",   

  },
  {
    id: 8,  
    image: "https://i.pinimg.com/736x/f5/6e/31/f56e31e15920f9fd3a37f57aa99c7403.jpg",  
    name: "Chic Look",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",    
    category  : "Women Top",    
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  {
    id: 9,  
    image: "https://i1-e.pinimg.com/1200x/c9/d5/06/c9d506f781eb94d1ccb7f4ffeceee460.jpg",  
    name: "Elegante Franse",    
    price: 1199,    
    priceLabel: "₹1199",    
    brand: "BIMFROX",   
    category: "Women Top",
    size: "S",    
    material: "Silk",    
    color: "White",    
    description: "Elegant silk blouse for a sophisticated look.", 
  },
  
];

// Product Card
const ProductCard = ({ image, name, priceLabel, brand, description }) => (
  <article className="bg-white dark:bg-gray-900 shadow-sm hover:shadow-lg transition-shadow duration-200 overflow-hidden flex flex-col">
    <div className="relative w-full pb-[75%] overflow-hidden"> {/* unified aspect ratio */}
      <img
        src={image}
        alt={name}
        onError={(e) => {
          // fallback image if the numbered image doesn't exist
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

export default function Women() {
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
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Shop All</h1>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 max-w-xl">
              Explore our complete collection of luxury fashion pieces — responsive and built with Tailwind.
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
