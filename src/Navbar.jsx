import { useEffect, useState } from 'react';

const LINKS = ['Home', 'Shop', 'Find A Store', 'About', 'Support'];

function MenuIcon({ open }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Navbar({ accentColor = '#ef4444', activePage = 'Home', onPageChange = () => {}, cartCount = 0, onOpenCart = () => {} }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 md:py-5 transition-all duration-300 ${
        scrolled || menuOpen || activePage !== 'Home' ? 'backdrop-blur-xl bg-black/80 border-b border-white/10 shadow-2xl' : 'bg-transparent'
      }`}
    >
      <button
        onClick={() => {
          onPageChange('Home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="flex items-center gap-1.5 text-white font-normal tracking-[0.15em] text-lg font-display shrink-0 hover:opacity-90 transition-opacity cursor-pointer text-left group"
      >
        <span className="text-[10px] align-super group-hover:animate-ping" style={{ color: accentColor }}>&apos;</span>
        <span className="group-hover:tracking-[0.2em] transition-all duration-300">SPEACTRA</span>
      </button>

      <div className="hidden md:flex items-center gap-8">
        {LINKS.map((label) => {
          const isActive = activePage === label;
          return (
            <button
              key={label}
              onClick={() => {
                onPageChange(label);
                if (label === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-sm transition-all relative pb-1 font-medium cursor-pointer ${
                isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white hover:scale-105'
              }`}
              style={isActive ? { color: accentColor } : undefined}
            >
              {label}
              {isActive && (
                <span
                  className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full transition-all duration-300 shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Shopping Cart Icon with Glow & Badge */}
        <button
          onClick={onOpenCart}
          className="relative p-2.5 text-white bg-white/10 hover:bg-white/20 rounded-full transition-all duration-300 flex items-center justify-center cursor-pointer hover:scale-110 shadow-lg border border-white/10 group"
          title="View Cart & Buy Now"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:rotate-12 transition-transform duration-300">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"></path>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <path d="M16 10a4 4 0 01-8 0"></path>
          </svg>
          {cartCount > 0 && (
            <span
              className="absolute -top-1 -right-1 text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center text-black shadow-[0_0_8px_rgba(255,255,255,0.8)] animate-pulse"
              style={{ backgroundColor: accentColor }}
            >
              {cartCount}
            </span>
          )}
        </button>

        {/* Order Now Button with Hover & Glow */}
        <button
          onClick={() => {
            if (cartCount > 0) {
              onOpenCart();
            } else {
              onPageChange('Shop');
            }
          }}
          className="group relative rounded-full border px-4 md:px-6 py-1.5 md:py-2 text-xs md:text-sm flex items-center gap-1.5 md:gap-2 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shrink-0 font-bold shadow-[0_0_15px_rgba(239,68,68,0.4)] overflow-hidden"
          style={{ borderColor: `${accentColor}aa`, color: '#ffffff', backgroundColor: `${accentColor}44` }}
        >
          <span className="hidden sm:inline">Order Now</span>
          <span className="sm:hidden">Order</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
          <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>

        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white shrink-0 hover:bg-white/10 cursor-pointer transition-transform hover:scale-105"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <MenuIcon open={menuOpen} />
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-t border-white/10 flex flex-col px-6 py-4 shadow-2xl animate-fadeIn">
          {LINKS.map((label) => {
            const isActive = activePage === label;
            return (
              <button
                key={label}
                onClick={() => {
                  setMenuOpen(false);
                  onPageChange(label);
                  if (label === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-base py-3.5 border-b border-white/10 last:border-none font-medium flex items-center justify-between cursor-pointer"
                style={isActive ? { color: accentColor } : { color: '#d1d5db' }}
              >
                <span>{label}</span>
                {isActive && <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
