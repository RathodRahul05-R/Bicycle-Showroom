import { useState } from 'react';
import { directToWhatsAppOrder } from './utils/whatsapp';

const PRODUCTS = [
  {
    id: 'bsa-platoon',
    name: 'BSA Platoon',
    category: 'Kids & Youth',
    price: 5299,
    originalPrice: 6499,
    isBestSeller: true,
    isTrending: true,
    stockLeft: 4,
    rating: 4.8,
    reviews: 142,
    image: 'https://images.unsplash.com/photo-1511994298241-608e28f14fde?auto=format&fit=crop&w=800&q=80',
    description: 'Rugged and agile youth mountain bike with reinforced steel frame, anti-skid all-terrain tires, and safety chain guard.',
    specs: { frame: 'High-Tensile Steel', wheel: '20 inch', brakes: 'Power V-Brakes', gears: 'Single Speed', weight: '9.5 kg' },
    colors: ['#0284c7', '#dc2626', '#16a34a']
  },
  {
    id: 'hercules-geolander',
    name: 'Hercules Geolander',
    category: 'Mountain Bikes',
    price: 12031,
    originalPrice: 14999,
    isBestSeller: true,
    isTrending: true,
    stockLeft: 2,
    rating: 4.9,
    reviews: 289,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    description: 'Built for trail exploration with 21-speed Shimano gearing, front zoom suspension, and dual mechanical disc brakes.',
    specs: { frame: 'Hydroformed Alloy 6061', wheel: '27.5 inch', brakes: 'Dual Mechanical Disc', gears: '21-Speed Shimano EZ Fire', weight: '14.2 kg' },
    colors: ['#84cc16', '#3b82f6', '#18181b']
  },
  {
    id: 'montra-timba',
    name: 'Montra Timba',
    category: 'City & Hybrid',
    price: 16856,
    originalPrice: 19500,
    isBestSeller: true,
    isTrending: false,
    stockLeft: 7,
    rating: 4.7,
    reviews: 195,
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?auto=format&fit=crop&w=800&q=80',
    description: 'The ultimate urban fitness hybrid. Ultra-lightweight frame geometry designed for fast city commutes and weekend fitness rides.',
    specs: { frame: 'Superlight 6061 Alloy', wheel: '700c Road-Hybrid', brakes: 'Promax Disc Brakes', gears: '24-Speed Microshift', weight: '12.8 kg' },
    colors: ['#0f766e', '#d97706', '#334155']
  },
  {
    id: 'montra-downtown',
    name: 'Montra Downtown',
    category: 'City & Hybrid',
    price: 23012,
    originalPrice: 26000,
    isBestSeller: true,
    isTrending: true,
    stockLeft: 3,
    rating: 4.9,
    reviews: 310,
    image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=800&q=80',
    description: 'Sleek metropolitan commuter with ergonomic touchpoints, puncture-resistant tires, and smooth precision gearing.',
    specs: { frame: 'Double-Butted Alloy', wheel: '700c x 35c', brakes: 'Tektro Hydraulic Disc', gears: '21-Speed Shimano Tourney', weight: '12.2 kg' },
    colors: ['#b45309', '#1e293b', '#047857']
  },
  {
    id: 'speactra-ridge-carbon',
    name: 'Speactra Ridge Carbon Pro',
    category: 'Mountain Bikes',
    price: 145000,
    originalPrice: 165000,
    isBestSeller: false,
    isTrending: true,
    stockLeft: 1,
    rating: 5.0,
    reviews: 94,
    image: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=800&q=80',
    description: 'Flagship full-suspension carbon enduro bike. Tuned for aggressive downhill drops and effortless technical climbs.',
    specs: { frame: 'Monocoque Carbon Fiber', wheel: '29 inch Boost', brakes: '4-Piston Hydraulic Disc', gears: '12-Speed Wireless SRAM GX', weight: '11.8 kg' },
    colors: ['#ef4444', '#000000', '#64748b']
  },
  {
    id: 'speactra-vortex-ebike',
    name: 'Speactra Vortex E-Performance',
    category: 'Electric Bikes',
    price: 189900,
    originalPrice: 210000,
    isBestSeller: false,
    isTrending: true,
    stockLeft: 2,
    rating: 4.9,
    reviews: 78,
    image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?auto=format&fit=crop&w=800&q=80',
    description: 'High-torque direct-drive electric bike. 750W motor delivers instant response with 60 miles range per charge.',
    specs: { frame: 'Hydroformed Alloy + Integrated Battery', wheel: '29 inch e-MTB', brakes: 'Magura MT5 e-Stop', gears: '11-Speed Shimano Deore XT', weight: '19.5 kg' },
    colors: ['#22c55e', '#0f172a', '#eab308']
  },
  {
    id: 'speactra-aero-sprint',
    name: 'Speactra Aero Sprint X',
    category: 'Road & Aero',
    price: 89999,
    originalPrice: 99999,
    isBestSeller: false,
    isTrending: false,
    stockLeft: 5,
    rating: 4.8,
    reviews: 62,
    image: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=800&q=80',
    description: 'Precision aerodynamic road racing bike. Wind-tunnel tested tube shapes with fully integrated cable routing.',
    specs: { frame: 'T800 Aero Carbon', wheel: '700c Carbon Deep Dish', brakes: 'Flat Mount Hydraulic', gears: '22-Speed Shimano 105 Di2', weight: '8.1 kg' },
    colors: ['#f59e0b', '#1e1b4b', '#ffffff']
  },
  {
    id: 'speactra-pro-helmet',
    name: 'Speactra Pro MIPS Helmet',
    category: 'Accessories & Gear',
    price: 4499,
    originalPrice: 5999,
    isBestSeller: false,
    isTrending: true,
    stockLeft: 9,
    rating: 4.9,
    reviews: 412,
    image: 'https://images.unsplash.com/photo-1559348349-86f1f65817fe?auto=format&fit=crop&w=800&q=80',
    description: 'Pro-grade ventilation helmet with integrated MIPS rotational impact protection system and Fidlock magnetic buckle.',
    specs: { frame: 'In-Mold Polycarbonate', wheel: 'Adjustable Dial Fit', brakes: 'MIPS Protection', gears: '18 Air Flow Vents', weight: '290g' },
    colors: ['#ef4444', '#18181b', '#38bdf8']
  }
];

const CATEGORIES = ['All Products', 'Best Sellers', 'Mountain Bikes', 'City & Hybrid', 'Electric Bikes', 'Kids & Youth', 'Accessories & Gear'];

export default function ShopPage({ onAddToCart, accentColor = '#ef4444' }) {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [activeModalProduct, setActiveModalProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(0);
  const [toastMessage, setToastMessage] = useState('');
  const [modalTab, setModalTab] = useState('specs');
  const [hoveredCardId, setHoveredCardId] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === 'All Products'
        ? true
        : selectedCategory === 'Best Sellers'
        ? product.isBestSeller
        : product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  // Directly direct to WhatsApp 9392472134 for selected product!
  const handleBuyNowDirect = (product, options = {}) => {
    if (onAddToCart) {
      onAddToCart(product);
    }
    showToast(`Directing ${product.name} to WhatsApp...`);
    directToWhatsAppOrder(product, options);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white pt-24 pb-24 px-4 sm:px-6 lg:px-12 relative overflow-hidden font-sans selection:bg-red-500 selection:text-white">
      {/* Dynamic Animated Ambient Background Glows */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] rounded-full blur-[180px] pointer-events-none opacity-25 animate-pulse"
        style={{ backgroundColor: accentColor }}
      />
      <div className="absolute top-[600px] right-0 w-[500px] h-[500px] rounded-full blur-[200px] pointer-events-none opacity-15 bg-blue-600" />
      <div className="absolute bottom-10 left-0 w-[600px] h-[400px] rounded-full blur-[180px] pointer-events-none opacity-15 bg-emerald-600" />

      {/* Floating Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-8 right-8 z-50 bg-neutral-900/95 border border-emerald-500/50 text-white px-6 py-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.8)] flex items-center gap-4 animate-bounce">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-sm font-semibold tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* Top Announcement Bar */}
      <div className="max-w-7xl mx-auto mb-6 bg-gradient-to-r from-red-950/40 via-neutral-900/60 to-red-950/40 border border-red-500/20 rounded-2xl py-2.5 px-6 flex items-center justify-between text-xs text-gray-300 backdrop-blur-md">
        <div className="flex items-center gap-2 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-white font-bold uppercase tracking-wider">WHATSAPP DIRECT ORDER STORE</span>
          <span className="hidden md:inline text-gray-400">• Direct to WhatsApp for Instant Order & Delivery</span>
        </div>
        <div className="flex items-center gap-4 font-semibold text-emerald-400 text-[11px] tracking-wide">
          <span>💬 WhatsApp Order Active</span>
          <span className="hidden sm:inline">🛡️ 100% Guaranteed Dispatch</span>
        </div>
      </div>

      {/* Main Store Header */}
      <div className="max-w-7xl mx-auto mb-10 border-b border-white/10 pb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-red-500 font-bold mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
            Official Flagship Store
          </div>
          <h1 className="text-4xl sm:text-6xl font-display uppercase tracking-wider text-white leading-none">
            PERFORMANCE <span style={{ color: accentColor }}>BICYCLES</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base mt-3 max-w-2xl leading-relaxed">
            Select any product to Buy Now directly on WhatsApp with full specs and custom options.
          </p>
        </div>

        {/* Search & Sorting Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full lg:w-auto">
          <div className="relative w-full sm:w-80 group">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-white transition-colors"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input
              type="text"
              placeholder="Search bikes, series, gear..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-neutral-900/90 border border-white/15 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/60 transition-all shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full sm:w-48 bg-neutral-900/90 border border-white/15 rounded-2xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-red-500/60 cursor-pointer shadow-inner"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Interactive Category Filter Pills with Hover Effects */}
      <div className="max-w-7xl mx-auto mb-12 overflow-x-auto pb-3 scrollbar-none flex items-center gap-2.5">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          const count =
            cat === 'All Products'
              ? PRODUCTS.length
              : cat === 'Best Sellers'
              ? PRODUCTS.filter((p) => p.isBestSeller).length
              : PRODUCTS.filter((p) => p.category === cat).length;

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer flex items-center gap-2 border ${
                isActive
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.5)] scale-105'
                  : 'bg-neutral-900/80 text-gray-400 border-white/10 hover:border-white/30 hover:text-white hover:bg-neutral-800 hover:scale-105'
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
                  isActive ? 'bg-black/40 text-white' : 'bg-white/10 text-gray-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Section 1: BEST SELLERS (ULTRA PREMIUM HOVER CARDS & DIRECT WHATSAPP BUY NOW) */}
      {selectedCategory === 'All Products' && !searchQuery && (
        <section className="max-w-7xl mx-auto mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-white flex items-center gap-3">
                <span>Best Sellers</span>
                <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-700/60 px-3 py-1 rounded-full uppercase tracking-wider">
                  🔥 High Demand
                </span>
              </h2>
              <p className="text-xs text-gray-400 mt-1">Click Buy Now to order selected products via WhatsApp</p>
            </div>

            <button
              onClick={() => setSelectedCategory('Best Sellers')}
              className="text-xs font-bold text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 group"
            >
              View all best sellers <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => {
              const isHovered = hoveredCardId === product.id;
              return (
                <div
                  key={product.id}
                  onMouseEnter={() => setHoveredCardId(product.id)}
                  onMouseLeave={() => setHoveredCardId(null)}
                  className="bg-white rounded-3xl p-5 shadow-2xl flex flex-col justify-between transition-all duration-500 transform hover:-translate-y-2 hover:scale-[1.02] text-black border border-gray-100 relative group overflow-hidden hover:shadow-[0_25px_50px_rgba(255,255,255,0.25)]"
                >
                  {/* Sheen light sweep on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-20" />

                  {/* Top Badge */}
                  <div className="flex items-center justify-between mb-3 z-10 relative">
                    <span className="bg-black/90 text-white text-[10px] uppercase font-extrabold tracking-widest px-2.5 py-1 rounded-full shadow-md">
                      IN STOCK
                    </span>
                    {product.isTrending && (
                      <span className="bg-amber-100 text-amber-800 text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md border border-amber-200">
                        ⚡ Trending
                      </span>
                    )}
                  </div>

                  {/* Product Image Stage */}
                  <div>
                    <div className="w-full h-48 rounded-2xl overflow-hidden mb-4 bg-gray-50 flex items-center justify-center p-3 relative group">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                      />

                      {/* Quick Specs Badge Overlay on Hover */}
                      <div className="absolute bottom-2 left-2 right-2 bg-black/85 backdrop-blur-md text-white text-[10px] py-1.5 px-3 rounded-xl flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span>{product.specs.frame}</span>
                        <span>{product.specs.gears}</span>
                      </div>
                    </div>

                    <h3 className="font-bold text-xl text-slate-900 font-sans tracking-tight mb-1 group-hover:text-red-600 transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-amber-500 mb-4 font-semibold">
                      <span>★ {product.rating}</span>
                      <span className="text-gray-400 font-normal">({product.reviews} verified reviews)</span>
                    </div>
                  </div>

                  {/* Price & Action Buttons */}
                  <div className="pt-3 border-t border-gray-100">
                    <div className="flex items-baseline gap-2">
                      <span className="font-extrabold text-xl text-slate-900 tracking-tight font-mono">
                        ₹ {product.price.toLocaleString('en-IN')}.00
                      </span>
                      {product.originalPrice && (
                        <span className="text-xs text-gray-400 line-through">
                          ₹ {product.originalPrice.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    <div className="text-[10px] text-gray-500 font-medium mb-4">
                      (MRP inclusive of all taxes)
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setActiveModalProduct(product);
                          setSelectedColor(0);
                          setModalTab('specs');
                        }}
                        className="flex-1 border-2 border-black hover:bg-black hover:text-white text-black text-xs font-bold py-2.5 px-3 rounded-full transition-all duration-300 cursor-pointer text-center"
                      >
                        View Details
                      </button>
                      <button
                        onClick={() => handleBuyNowDirect(product)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold py-2.5 px-4 rounded-full flex items-center justify-center gap-1.5 transition-all duration-300 hover:scale-105 cursor-pointer shrink-0 shadow-lg hover:shadow-emerald-600/50"
                        title="Buy Now directly on WhatsApp 9392472134"
                      >
                        <span>Buy Now</span>
                        <span className="text-xs">💬</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Section 2: MAIN PRODUCTS GRID (DARK GLASS LUXURY STYLING WITH ULTRA ANIMATIONS) */}
      <section className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans tracking-tight text-white">
              {selectedCategory === 'All Products' ? 'All Models & Accessories' : selectedCategory}
            </h2>
            <p className="text-xs text-gray-400 mt-1">Found {filteredProducts.length} high-performance items</p>
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-neutral-900/60 rounded-3xl border border-white/10 backdrop-blur-md">
            <p className="text-gray-400 text-lg">No bicycles or gear match your current search filter.</p>
            <button
              onClick={() => {
                setSelectedCategory('All Products');
                setSearchQuery('');
              }}
              className="mt-5 px-8 py-3 bg-red-600 text-white font-bold text-xs uppercase tracking-wider rounded-full hover:bg-red-500 transition-all duration-300 shadow-[0_0_20px_rgba(239,68,68,0.5)]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onMouseEnter={() => setHoveredCardId(product.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                className="bg-gradient-to-b from-neutral-900/90 via-neutral-950/95 to-black border border-white/10 hover:border-emerald-500/50 rounded-3xl p-5 flex flex-col justify-between transition-all duration-500 hover:shadow-[0_20px_50px_rgba(16,185,129,0.2)] transform hover:-translate-y-2 hover:scale-[1.01] group relative overflow-hidden backdrop-blur-xl"
              >
                {/* Neon Edge Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/10 to-emerald-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                <div>
                  {/* Category & Badge */}
                  <div className="flex items-center justify-between text-xs mb-3 z-10 relative">
                    <span className="text-gray-400 font-semibold tracking-wider uppercase text-[10px]">
                      {product.category}
                    </span>
                    {product.isBestSeller ? (
                      <span className="bg-amber-500/20 text-amber-400 border border-amber-500/40 text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full tracking-wider">
                        ★ Best Seller
                      </span>
                    ) : (
                      <span className="text-emerald-400 text-[10px] font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        {product.stockLeft} left in stock
                      </span>
                    )}
                  </div>

                  {/* Image Stage */}
                  <div className="w-full h-52 rounded-2xl overflow-hidden mb-4 bg-neutral-950/80 border border-white/5 flex items-center justify-center p-3 relative group-hover:border-white/20 transition-all duration-300">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 ease-out"
                    />

                    {/* Hover Quick Specs */}
                    <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md text-[10px] text-gray-300 px-2.5 py-1 rounded-lg border border-white/10 font-mono">
                      {product.specs.weight}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-bold text-xl text-white font-sans tracking-tight mb-1.5 group-hover:text-emerald-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  {/* Key specs badge list */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    <span className="text-[10px] bg-white/5 border border-white/10 text-gray-300 px-2.5 py-1 rounded-md font-mono">
                      {product.specs.frame}
                    </span>
                    <span className="text-[10px] bg-white/5 border border-white/10 text-gray-300 px-2.5 py-1 rounded-md font-mono">
                      {product.specs.gears}
                    </span>
                  </div>
                </div>

                {/* Pricing & Actions */}
                <div className="pt-4 border-t border-white/10 relative z-10">
                  <div className="flex items-baseline gap-2 mb-0.5">
                    <span className="font-extrabold text-xl text-white font-mono tracking-tight">
                      ₹ {product.price.toLocaleString('en-IN')}.00
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-gray-500 line-through">
                        ₹ {product.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <div className="text-[10px] text-gray-400 mb-4">
                    (MRP inclusive of all taxes)
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setActiveModalProduct(product);
                        setSelectedColor(0);
                        setModalTab('specs');
                      }}
                      className="flex-1 border border-white/20 hover:border-white hover:bg-white/10 text-white text-xs font-semibold py-2.5 px-3 rounded-full transition-all duration-300 cursor-pointer text-center"
                    >
                      View Specs
                    </button>
                    <button
                      onClick={() => handleBuyNowDirect(product)}
                      className="py-2.5 px-4 rounded-full text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center gap-1.5 transition-all duration-300 hover:scale-105 cursor-pointer shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.4)] hover:shadow-[0_0_25px_rgba(16,185,129,0.7)]"
                    >
                      <span>Buy Now</span>
                      <span>💬</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* QUICK VIEW / PRODUCT DETAILS MODAL WITH LUXURY TABS */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn">
          <div className="bg-gradient-to-b from-neutral-900 to-black border border-white/20 rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-[0_25px_60px_rgba(0,0,0,0.9)] relative p-4 sm:p-10 text-white">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-red-600 flex items-center justify-center text-white transition-all duration-300 cursor-pointer hover:rotate-90 text-sm sm:text-base z-20"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Product Preview Stage */}
              <div className="flex flex-col items-center justify-center bg-neutral-950 rounded-3xl p-8 border border-white/10 relative overflow-hidden group">
                <span className="absolute top-4 left-4 bg-red-600/80 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full border border-red-500">
                  {activeModalProduct.category}
                </span>

                <img
                  src={activeModalProduct.image}
                  alt={activeModalProduct.name}
                  className="max-h-80 object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="flex items-center gap-3 mt-6">
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Available Paints:</span>
                  {activeModalProduct.colors.map((color, idx) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(idx)}
                      className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                        selectedColor === idx ? 'scale-125 border-white shadow-[0_0_15px_rgba(255,255,255,0.8)]' : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              {/* Product Info & Tabs */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-amber-400 font-bold mb-2">
                    <span>★ {activeModalProduct.rating} ({activeModalProduct.reviews} customer reviews)</span>
                    <span className="text-emerald-400">In Stock • Ships in 48h</span>
                  </div>

                  <h3 className="text-3xl font-bold font-sans text-white mb-3">
                    {activeModalProduct.name}
                  </h3>

                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-3xl font-extrabold text-white font-mono">
                      ₹ {activeModalProduct.price.toLocaleString('en-IN')}.00
                    </span>
                    {activeModalProduct.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">
                        ₹ {activeModalProduct.originalPrice.toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-400 mb-6">
                    Inclusive of all taxes & free nationwide home delivery
                  </div>

                  {/* Modal Tab Switcher */}
                  <div className="flex border-b border-white/10 mb-6">
                    {['specs', 'geometry', 'shipping'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setModalTab(tab)}
                        className={`pb-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 ${
                          modalTab === tab
                            ? 'border-emerald-500 text-white'
                            : 'border-transparent text-gray-500 hover:text-gray-300'
                        }`}
                      >
                        {tab === 'specs' ? 'Specifications' : tab === 'geometry' ? 'Frame Size' : 'Delivery & Care'}
                      </button>
                    ))}
                  </div>

                  {/* Tab Content */}
                  {modalTab === 'specs' && (
                    <div className="bg-neutral-950 rounded-2xl p-4 border border-white/10 text-xs space-y-2.5 mb-6 font-sans">
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-gray-400">Frame Construction</span>
                        <span className="font-semibold text-white">{activeModalProduct.specs.frame}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-gray-400">Drivetrain</span>
                        <span className="font-semibold text-white">{activeModalProduct.specs.gears}</span>
                      </div>
                      <div className="flex justify-between py-1 border-b border-white/5">
                        <span className="text-gray-400">Braking System</span>
                        <span className="font-semibold text-white">{activeModalProduct.specs.brakes}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-gray-400">Total Net Weight</span>
                        <span className="font-semibold text-white">{activeModalProduct.specs.weight}</span>
                      </div>
                    </div>
                  )}

                  {modalTab === 'geometry' && (
                    <div className="mb-6 space-y-3">
                      <label className="block text-xs uppercase font-semibold text-gray-400 tracking-wider">
                        Select Frame Geometry Size
                      </label>
                      <div className="flex gap-2.5">
                        {['S (5’2”-5’7”)', 'M (5’7”-6’0”)', 'L (6’0”-6’3”)', 'XL (6’3”+)'].map((sz) => (
                          <button
                            key={sz}
                            onClick={() => setSelectedSize(sz)}
                            className={`px-4 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                              selectedSize === sz
                                ? 'bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.5)]'
                                : 'bg-neutral-900 text-gray-300 border-white/10 hover:border-white/30'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {modalTab === 'shipping' && (
                    <div className="bg-neutral-950 rounded-2xl p-4 border border-white/10 text-xs space-y-2 mb-6 text-gray-300">
                      <p>🚚 <strong>Express Nationwide Delivery:</strong> Ships direct from our lab within 48 hours.</p>
                      <p>🛠️ <strong>100% Pre-Assembled:</strong> Arrives ready to ride.</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-4 pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      handleBuyNowDirect(activeModalProduct, {
                        size: selectedSize,
                        color: activeModalProduct.colors[selectedColor]
                      });
                      setActiveModalProduct(null);
                    }}
                    className="flex-1 py-4 px-8 rounded-full font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-500 transition-all duration-300 hover:scale-105 cursor-pointer shadow-[0_0_30px_rgba(16,185,129,0.6)] text-center uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <span>BUY NOW ON WHATSAPP</span>
                    <span>💬</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
