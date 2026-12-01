import { useRef, useState } from 'react';
import { directToWhatsAppOrder } from './utils/whatsapp';
import AnimatedNumber from './AnimatedNumber';

function ArrowIcon({ direction }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" className="sm:w-4 sm:h-4">
      <path
        d={direction === 'next' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="sm:w-3.5 sm:h-3.5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <path d="M5 21c8-1 14-7 15-15C12 7 6 13 5 21z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GaugeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 13l4-4M9 5h6" strokeLinecap="round" />
    </svg>
  );
}

function SpringIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <path d="M6 3v3l6 2-6 2 6 2-6 2 6 2v3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CogIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-4 sm:h-4">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function HeroActions({ activeColor, onOrderNow, onExploreShop, compact = false }) {
  return (
    <>
      <button
        onClick={onOrderNow}
        className={`group relative rounded-full ${
          compact ? 'px-4 py-2 text-xs gap-1.5' : 'px-8 py-3.5 text-sm gap-2 hover:scale-105'
        } font-bold text-white flex items-center transition-all duration-300 active:scale-95 cursor-pointer shadow-2xl overflow-hidden shrink-0`}
        style={{ backgroundColor: activeColor, boxShadow: `0 0 25px ${activeColor}88` }}
      >
        <span className={`relative z-10 flex items-center ${compact ? 'gap-1.5' : 'gap-2'}`}>
          <span>Order Now</span>
          <span className="group-hover:translate-x-1.5 transition-transform">→</span>
        </span>
        <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </button>

      <button
        onClick={onExploreShop}
        className={`flex items-center ${
          compact ? 'gap-1.5 text-xs' : 'gap-2 text-sm'
        } text-white hover:text-amber-400 transition-colors cursor-pointer group py-1`}
      >
        <span
          className={`${
            compact ? 'w-7 h-7' : 'w-9 h-9 group-hover:scale-110'
          } rounded-full border border-white/25 flex items-center justify-center shrink-0 group-hover:border-amber-400 transition-all duration-300`}
        >
          <PlayIcon />
        </span>
        <span className="font-medium group-hover:underline">Explore Shop</span>
      </button>
    </>
  );
}

const FEATURES = [
  { id: 'fast', Icon: BoltIcon, title: 'Lightning Fast', desc: 'Built for explosive speed on every terrain.' },
  { id: 'control', Icon: ShieldIcon, title: 'Unstoppable Control', desc: 'Advanced suspension for ultimate stability.' },
  { id: 'frame', Icon: LeafIcon, title: 'Lightweight Frame', desc: 'Premium materials for maximum performance.' },
  { id: 'eng', Icon: CogIcon, title: 'Precision Engineering', desc: 'Every detail crafted for perfection.' },
];

const STATS = [
  { Icon: GaugeIcon, val: 29, suffix: '"', label: 'Wheel Size' },
  { Icon: SpringIcon, val: 160, suffix: 'mm', label: 'Travel' },
  { Icon: LeafIcon, val: 13.2, suffix: 'kg', decimals: 1, label: 'Weight' },
  { Icon: CogIcon, val: 12, suffix: ' Speed', label: 'Drivetrain' },
];

export default function BikeCarouselSection({
  bikes,
  activeIndex,
  onSelect,
  headlineRef: externalHeadlineRef,
  onNavigateToShop,
  onAddToCart,
}) {
  const localHeadlineRef = useRef(null);
  const headlineRef = externalHeadlineRef || localHeadlineRef;
  const touchStartRef = useRef(null);
  const active = bikes[activeIndex];
  const [hoveredFeature, setHoveredFeature] = useState(null);

  const select = (i, direction) => {
    if (i === activeIndex) return;
    onSelect(i, direction);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const target = e.target;
    if (target && typeof target.closest === 'function' && target.closest('button, a, input, select')) {
      touchStartRef.current = null;
      return;
    }
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || !e.changedTouches.length) return;

    const dx = e.changedTouches[0].clientX - start.x;
    const dy = e.changedTouches[0].clientY - start.y;

    // Only switch on deliberate horizontal swipe so vertical page scroll never conflicts
    if (Math.abs(dx) < 42 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;

    if (dx < 0) {
      select((activeIndex + 1) % bikes.length, 1);
    } else {
      select((activeIndex - 1 + bikes.length) % bikes.length, -1);
    }
  };

  const handleOrderNowClick = () => {
    const selectedProduct = {
      id: active.name.toLowerCase(),
      name: `Speactra ${active.name} Performance Bike`,
      price: active.price || 41999,
      category: 'Flagship Series',
      image: '/images/rock-pedestal.png',
    };
    if (onAddToCart) {
      onAddToCart(selectedProduct);
    }
    directToWhatsAppOrder(selectedProduct);
  };

  return (
    <div
      className="relative w-full h-full touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Left column: badge, headline, description, CTAs - Top on mobile, vertically centered left on desktop */}
      <div className="absolute left-4 right-4 sm:right-auto sm:left-8 md:left-16 top-[74px] sm:top-1/2 sm:-translate-y-1/2 max-w-[92vw] sm:max-w-md z-10">
        <span
          className="inline-block rounded-full border px-2.5 py-0.5 sm:px-3 sm:py-1 text-[8px] xs:text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.25em] uppercase mb-1.5 sm:mb-4 font-semibold transition-all duration-300 hover:scale-105 cursor-default"
          style={{ borderColor: `${active.color}aa`, color: active.color, boxShadow: `0 0 12px ${active.color}44` }}
        >
          2025 Collection
        </span>

        <h1 ref={headlineRef} className="font-display leading-[1.05] text-2xl xs:text-3xl sm:text-4xl md:text-6xl mb-1.5 sm:mb-5">
          <span className="block text-white">Ride The</span>
          <span className="block uppercase transition-colors duration-500" style={{ color: active.color }}>
            {active.name}
          </span>
        </h1>

        <p className="text-gray-300 text-[11px] xs:text-xs sm:text-sm md:text-base leading-relaxed mb-0 sm:mb-7 max-w-xs sm:max-w-none">
          Engineered for speed. Built for control.
          <br className="hidden sm:inline" />
          {' '}Dominate every trail with <span className="text-white font-bold">{active.name}</span>.
        </p>

        {/* Desktop CTAs */}
        <div className="hidden sm:flex items-center gap-4">
          <HeroActions
            activeColor={active.color}
            onOrderNow={handleOrderNowClick}
            onExploreShop={() => onNavigateToShop && onNavigateToShop()}
          />
        </div>
      </div>

      {/* Right column: Desktop feature cards */}
      <div className="hidden lg:flex flex-col absolute right-8 md:right-16 top-1/2 -translate-y-1/2 w-72 md:w-80 gap-3 z-10">
        {FEATURES.map(({ id, Icon, title, desc }) => {
          const isHovered = hoveredFeature === id;
          return (
            <div
              key={id}
              onMouseEnter={() => setHoveredFeature(id)}
              onMouseLeave={() => setHoveredFeature(null)}
              className={`flex items-start gap-3.5 p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer backdrop-blur-md relative overflow-hidden ${
                isHovered
                  ? 'bg-neutral-900/90 border-white/40 scale-105 shadow-[0_10px_30px_rgba(0,0,0,0.8)] -translate-x-2'
                  : 'bg-black/30 border-white/10 hover:border-white/25 hover:bg-neutral-900/40'
              }`}
              style={
                isHovered
                  ? { borderColor: active.color, boxShadow: `0 0 20px ${active.color}44` }
                  : undefined
              }
            >
              <div
                className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transition-opacity duration-500 pointer-events-none ${
                  isHovered ? 'opacity-100' : 'opacity-0'
                }`}
              />

              <span
                className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 ${
                  isHovered ? 'scale-110 shadow-md rotate-6' : ''
                }`}
                style={{
                  borderColor: isHovered ? active.color : `${active.color}66`,
                  backgroundColor: isHovered ? `${active.color}33` : 'transparent',
                  color: active.color,
                  boxShadow: isHovered ? `0 0 15px ${active.color}` : 'none',
                }}
              >
                <Icon />
              </span>

              <div>
                <h3
                  className={`text-xs sm:text-sm font-bold transition-colors duration-300 mb-0.5 ${
                    isHovered ? 'text-white' : 'text-gray-200'
                  }`}
                  style={isHovered ? { color: active.color } : undefined}
                >
                  {title}
                </h3>
                <p className="text-gray-400 text-[11px] sm:text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Responsive Next/Prev arrows - Positioned on sides without text collision */}
      <button
        onClick={() => select((activeIndex - 1 + bikes.length) % bikes.length, -1)}
        className="flex absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-white/25 items-center justify-center text-white/80 hover:text-white hover:border-white/60 hover:bg-white/10 hover:scale-110 transition-all duration-300 cursor-pointer shadow-xl backdrop-blur-md"
        aria-label="Previous bike"
      >
        <ArrowIcon direction="prev" />
      </button>
      <button
        onClick={() => select((activeIndex + 1) % bikes.length, 1)}
        className="flex absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full border border-white/25 items-center justify-center text-white/80 hover:text-white hover:border-white/60 hover:bg-white/10 hover:scale-110 transition-all duration-300 cursor-pointer shadow-xl backdrop-blur-md"
        aria-label="Next bike"
      >
        <ArrowIcon direction="next" />
      </button>

      {/* Bottom stat bar - Adaptive Grid on Mobile & Flex on Desktop */}
      <div className="absolute bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 w-[94%] sm:w-[92%] max-w-4xl z-10">
        {/* Mobile CTAs positioned on the bottom side above pagination dots */}
        <div className="flex sm:hidden items-center justify-center gap-3 mb-2.5">
          <HeroActions
            compact
            activeColor={active.color}
            onOrderNow={handleOrderNowClick}
            onExploreShop={() => onNavigateToShop && onNavigateToShop()}
          />
        </div>

        {/* Pagination dots above stat bar */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
          {bikes.map((bike, i) => {
            const isActive = i === activeIndex;
            return (
              <button
                key={bike.name}
                onClick={() => select(i)}
                aria-label={`Show ${bike.name}`}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  isActive ? 'w-6 sm:w-9' : 'w-2 sm:w-3 bg-white/40 hover:bg-white/70'
                }`}
                style={{
                  backgroundColor: isActive ? bike.color : undefined,
                  boxShadow: isActive ? `0 0 14px ${bike.color}` : 'none',
                }}
              />
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-x-2 gap-y-2 sm:flex sm:items-center sm:justify-around rounded-2xl border border-white/10 bg-black/75 backdrop-blur-md px-3 sm:px-6 md:px-10 py-2.5 sm:py-4 sm:divide-x sm:divide-white/10 shadow-2xl">
          {STATS.map(({ Icon, val, suffix, decimals, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 sm:gap-3 px-1.5 sm:px-4 py-0.5 sm:py-1 rounded-xl transition-all duration-300 hover:bg-white/10 cursor-pointer hover:scale-105 group"
            >
              <span
                className="w-6 h-6 sm:w-9 sm:h-9 shrink-0 rounded-full border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12"
                style={{ borderColor: `${active.color}88`, color: active.color, backgroundColor: `${active.color}15` }}
              >
                <Icon />
              </span>
              <div className="min-w-0">
                <div className="text-white text-xs sm:text-sm md:text-lg font-semibold leading-tight truncate group-hover:text-amber-400 transition-colors">
                  <AnimatedNumber value={val} suffix={suffix} decimals={decimals || 0} />
                </div>
                <div className="text-gray-400 text-[8px] xs:text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wide truncate">
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
