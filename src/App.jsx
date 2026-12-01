import { useEffect, useLayoutEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import Scene from './Scene';
import Preloader from './Preloader';
import Navbar from './Navbar';
import LikeWidget from './LikeWidget';
import BikeCarouselSection from './BikeCarouselSection';
import ShopPage from './ShopPage';
import FindStorePage from './FindStorePage';
import CartDrawer from './CartDrawer';
import AnimatedNumber from './AnimatedNumber';
import { useSectionInView } from './useSectionInView';


// Only 3 real GLB models exist. Colors match each model's actual paint,
// not an arbitrary palette — bike.glb's frame is red, so its glow is red.
const BIKES = [
  { name: 'Ridge', price: 41999, model: '/models/bike.glb', color: '#ef4444', glow: '#991b1b' },
  { name: 'Vortex', price: 48999, model: '/models/bike-vortex.glb', color: '#22c55e', glow: '#15803d' },
  { name: 'Spectra', price: 32999, model: '/models/bike-spectra.glb', color: '#f59e0b', glow: '#b45309' },
];

// Hook: fades a fixed hero-only layer out as the user scrolls past section 1.
function useHeroScrollFade() {
  const [opacity, setOpacity] = useState(1);
  useEffect(() => {
    const onScroll = () => {
      const fade = 1 - window.scrollY / (window.innerHeight * 0.8);
      setOpacity(Math.max(0, Math.min(1, fade)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return opacity;
}



// Everything behind the bike in the hero: radial glow, rock pedestal, and a
// giant ghost text of the active bike's name. Animated by the unified GSAP
// timeline in App so typography, glow, and bike move in lockstep.
function HeroBackdrop({ name, color, glow, glowRef, screenGlowRef, ghostTextRef }) {
  const opacity = useHeroScrollFade();

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none select-none" style={{ opacity }}>
      <div
        ref={glowRef}
        className="absolute inset-0"
        style={{
          '--glow-color': glow,
          background: 'radial-gradient(ellipse 65% 55% at 50% 58%, var(--glow-color) 0%, transparent 78%)',
          opacity: 0.65,
        }}
      />

      <div
        ref={screenGlowRef}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 38% 32% at 50% 76%, ${color} 0%, transparent 70%)`,
          opacity: 0.85,
          mixBlendMode: 'screen',
        }}
      />

      <img
        src="/images/rock-pedestal.webp"
        alt=""
        loading="eager"
        decoding="async"
        className="absolute left-1/2 -translate-x-1/2 w-[1000px] max-w-[78vw] object-contain brightness-50 contrast-125"
        style={{ bottom: '-2vh' }}
      />

      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] blur-2xl"
        style={{
          bottom: '34vh',
          width: '360px',
          height: '70px',
          background: 'rgba(0,0,0,0.75)',
        }}
      />

      <h2
        ref={ghostTextRef}
        className="absolute top-[28%] left-1/2 -translate-x-1/2 -translate-y-1/2 font-display tracking-wide text-[52px] sm:text-[80px] md:text-[170px] leading-none whitespace-nowrap uppercase"
        style={{ color, opacity: 0.08 }}
      >
        {name}
      </h2>
    </div>
  );
}

function BagIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M6 8h12l1 13H5L6 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function Fade({ children, className = '', threshold = 0.45, from = 'left' }) {
  const [ref, inView] = useSectionInView(threshold);
  const translate =
    from === 'left'
      ? inView
        ? 'translate-x-0'
        : '-translate-x-8'
      : from === 'right'
      ? inView
        ? 'translate-x-0'
        : 'translate-x-8'
      : inView
      ? 'translate-y-0'
      : 'translate-y-8';

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        inView ? 'opacity-100' : 'opacity-0'
      } ${translate} ${className}`}
    >
      {children}
    </div>
  );
}

function Section({ id, className = '', children }) {
  return (
    <section id={id} className={`relative h-screen w-full ${className}`}>
      {children}
    </section>
  );
}

function DebugBadge() {
  const isDebug =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === 'true';
  if (!isDebug) return null;
  return (
    <div className="fixed top-2 left-1/2 -translate-x-1/2 z-30 bg-red-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full pointer-events-none">
      Debug Mode — scroll camera disabled
    </div>
  );
}

export default function App() {
  const [activeBikeIndex, setActiveBikeIndex] = useState(0);
  const [switchSeq, setSwitchSeq] = useState(0);
  const activeIndexRef = useRef(0);
  const transitionDirRef = useRef(1);
  const [activePage, setActivePage] = useState('Home');
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const sceneWrapperRef = useRef(null);
  const bikeTransitionRef = useRef({ xOffset: 0, rotY: 0, scale: 1 });
  const glowRef = useRef(null);
  const screenGlowRef = useRef(null);
  const ghostTextRef = useRef(null);
  const headlineRef = useRef(null);
  const switchTimelineRef = useRef(null);

  useLayoutEffect(() => {
    if (switchSeq === 0) return;

    const dir = transitionDirRef.current;
    const nextBike = BIKES[activeBikeIndex];

    if (switchTimelineRef.current) {
      switchTimelineRef.current.kill();
    }

    bikeTransitionRef.current.xOffset = dir * 0.75;
    bikeTransitionRef.current.rotY = dir * 0.45;
    bikeTransitionRef.current.scale = 0.88;

    const tl = gsap.timeline({
      defaults: { overwrite: 'auto' },
    });

    tl.to(
      bikeTransitionRef.current,
      {
        xOffset: 0,
        rotY: 0,
        scale: 1,
        duration: 0.52,
        ease: 'power3.out',
      },
      0
    );

    if (ghostTextRef.current) {
      tl.fromTo(
        ghostTextRef.current,
        { x: dir * 60, opacity: 0 },
        { x: 0, opacity: 0.08, color: nextBike.color, duration: 0.52, ease: 'power3.out' },
        0
      );
    }

    if (headlineRef.current) {
      tl.fromTo(
        headlineRef.current,
        { x: dir * 16, y: 8, opacity: 0 },
        { x: 0, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' },
        0
      );
    }

    if (glowRef.current) {
      tl.to(
        glowRef.current,
        { '--glow-color': nextBike.glow, duration: 0.55, ease: 'power2.out' },
        0
      );
    }

    if (screenGlowRef.current) {
      tl.to(
        screenGlowRef.current,
        {
          background: `radial-gradient(ellipse 38% 32% at 50% 76%, ${nextBike.color} 0%, transparent 70%)`,
          duration: 0.55,
          ease: 'power2.out',
        },
        0
      );
    }

    switchTimelineRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [switchSeq, activeBikeIndex]);

  const handlePageChange = (page) => {
    setActivePage(page);
    if (page === 'About') {
      setActivePage('Home');
      setTimeout(() => {
        const storyEl = document.getElementById('story');
        if (storyEl) storyEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else if (page === 'Support') {
      setActivePage('Home');
      setTimeout(() => {
        const transitionEl = document.getElementById('transition');
        if (transitionEl) transitionEl.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      handleRemoveCartItem(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
  };

  const handleRemoveCartItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const switchBike = (newIndex, explicitDirection) => {
    const currentIndex = activeIndexRef.current;
    if (newIndex === currentIndex) return;

    const total = BIKES.length;
    const forwardDist = (newIndex - currentIndex + total) % total;
    const backwardDist = (currentIndex - newIndex + total) % total;
    const dir =
      explicitDirection === 1 || explicitDirection === -1
        ? explicitDirection
        : forwardDist <= backwardDist
        ? 1
        : -1;

    activeIndexRef.current = newIndex;
    transitionDirRef.current = dir;
    setActiveBikeIndex(newIndex);
    setSwitchSeq((s) => s + 1);
  };

  return (
    <>
      <Preloader />
      
      {/* Navbar rendered on all pages */}
      <Navbar
        accentColor={BIKES[activeBikeIndex].color}
        activePage={activePage}
        onPageChange={handlePageChange}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        accentColor={BIKES[activeBikeIndex].color}
      />

      {/* Page Routing */}
      {activePage === 'Shop' ? (
        <ShopPage onAddToCart={handleAddToCart} accentColor={BIKES[activeBikeIndex].color} />
      ) : activePage === 'Find A Store' ? (
        <FindStorePage accentColor={BIKES[activeBikeIndex].color} />
      ) : (
        <>
          <Scene
            ref={sceneWrapperRef}
            bikes={BIKES}
            activeIndex={activeBikeIndex}
            modelPath={BIKES[activeBikeIndex].model}
            transitionRef={bikeTransitionRef}
          />
          <HeroBackdrop
            name={BIKES[activeBikeIndex].name}
            color={BIKES[activeBikeIndex].color}
            glow={BIKES[activeBikeIndex].glow}
            glowRef={glowRef}
            screenGlowRef={screenGlowRef}
            ghostTextRef={ghostTextRef}
          />
          <DebugBadge />
          <LikeWidget />

          <div className="relative z-10">
            <div id="scroll-root">

        {/* 1. Hero — the bike carousel */}
        <Section id="hero">
          <BikeCarouselSection
            bikes={BIKES}
            activeIndex={activeBikeIndex}
            onSelect={switchBike}
            headlineRef={headlineRef}
            onNavigateToShop={() => handlePageChange('Shop')}
            onAddToCart={handleAddToCart}
          />
        </Section>

        {/* 2. Transition beat between the carousel and the rest of the scroll */}
        <Section id="dominance">
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <Fade from="left">
              <div className="absolute left-8 md:left-16 top-44 flex flex-col gap-6 md:gap-10">
                {[
                  { num: 45, unit: 'MPH', label: 'Top Speed' },
                  { num: 60, unit: 'MI', label: 'Range Per Charge' },
                ].map(({ num, unit, label }) => (
                  <div key={label} className="flex items-start gap-4">
                    <span
                      className="w-8 h-px mt-4 shrink-0"
                      style={{ backgroundColor: BIKES[activeBikeIndex].color }}
                    />
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-white text-4xl md:text-6xl leading-none">
                          <AnimatedNumber value={num} />
                        </span>
                        <span className="text-gray-400 text-sm tracking-wide">{unit}</span>
                      </div>
                      <div className="text-gray-500 text-[11px] tracking-[0.25em] uppercase mt-2">{label}</div>
                    </div>
                  </div>
                ))}
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                  Built for the ride that pushes back — instant torque and real range mean the
                  {' '}{BIKES[activeBikeIndex].name} doesn't slow down when the trail gets serious.
                </p>
                <button
                  className="rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide uppercase text-white border transition-all hover:bg-white/10 w-fit"
                  style={{
                    borderColor: `${BIKES[activeBikeIndex].color}80`,
                    boxShadow: `0 0 18px ${BIKES[activeBikeIndex].color}55`,
                  }}
                >
                  See Performance
                </button>
              </div>
            </Fade>

            <Fade from="right">
              <div className="absolute right-8 md:right-16 top-44 flex flex-col gap-6 md:gap-10 items-end text-right">
                {[
                  { num: 750, unit: 'W', label: 'Motor Power' },
                  { num: 90, unit: 'NM', label: 'Peak Torque' },
                ].map(({ num, unit, label }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div>
                      <div className="flex items-baseline gap-2 justify-end">
                        <span className="text-gray-400 text-sm tracking-wide">{unit}</span>
                        <span className="font-display text-white text-4xl md:text-6xl leading-none">
                          <AnimatedNumber value={num} />
                        </span>
                      </div>
                      <div className="text-gray-500 text-[11px] tracking-[0.25em] uppercase mt-2">{label}</div>
                    </div>
                    <span
                      className="w-8 h-px mt-4 shrink-0"
                      style={{ backgroundColor: BIKES[activeBikeIndex].color }}
                    />
                  </div>
                ))}
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs text-right">
                  A direct-drive motor and precision-tuned gearing put every watt straight into
                  forward motion — no lag, no wasted power.
                </p>
                <button
                  className="rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide uppercase text-black transition-transform hover:scale-105 w-fit"
                  style={{
                    backgroundColor: BIKES[activeBikeIndex].color,
                    boxShadow: `0 0 22px ${BIKES[activeBikeIndex].color}99`,
                  }}
                >
                  See Drivetrain
                </button>
              </div>
            </Fade>
          </div>

          {/* Mobile Clean Layout with Ultra Hover & Active Touch Feedback */}
          <div className="md:hidden absolute top-12 xs:top-16 left-3 right-3 sm:left-6 sm:right-6 z-20">
            <Fade from="up">
              <div className="bg-black/85 backdrop-blur-xl border border-white/15 hover:border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-3.5 sm:gap-4 text-center transition-all duration-300 hover:scale-[1.01] cursor-pointer group hover:shadow-[0_15px_40px_rgba(239,68,68,0.25)]">
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3 border-b border-white/10 pb-3.5">
                  <div className="p-2 sm:p-3 rounded-xl border border-white/5 hover:border-white/30 bg-white/5 hover:bg-white/15 transition-all duration-300 active:scale-95 cursor-pointer">
                    <div className="text-xl sm:text-2xl font-display text-white group-hover:text-amber-400 transition-colors">
                      <AnimatedNumber value={45} /> <span className="text-xs text-gray-400">MPH</span>
                    </div>
                    <div className="text-[8px] xs:text-[9px] uppercase tracking-widest text-gray-400 mt-1 font-medium">Top Speed</div>
                  </div>
                  <div className="p-2 sm:p-3 rounded-xl border border-white/5 hover:border-white/30 bg-white/5 hover:bg-white/15 transition-all duration-300 active:scale-95 cursor-pointer">
                    <div className="text-xl sm:text-2xl font-display text-white group-hover:text-amber-400 transition-colors">
                      <AnimatedNumber value={60} /> <span className="text-xs text-gray-400">MI</span>
                    </div>
                    <div className="text-[8px] xs:text-[9px] uppercase tracking-widest text-gray-400 mt-1 font-medium">Range</div>
                  </div>
                  <div className="p-2 sm:p-3 rounded-xl border border-white/5 hover:border-white/30 bg-white/5 hover:bg-white/15 transition-all duration-300 active:scale-95 cursor-pointer">
                    <div className="text-xl sm:text-2xl font-display text-white group-hover:text-amber-400 transition-colors">
                      <AnimatedNumber value={750} /> <span className="text-xs text-gray-400">W</span>
                    </div>
                    <div className="text-[8px] xs:text-[9px] uppercase tracking-widest text-gray-400 mt-1 font-medium">Motor Power</div>
                  </div>
                  <div className="p-2 sm:p-3 rounded-xl border border-white/5 hover:border-white/30 bg-white/5 hover:bg-white/15 transition-all duration-300 active:scale-95 cursor-pointer">
                    <div className="text-xl sm:text-2xl font-display text-white group-hover:text-amber-400 transition-colors">
                      <AnimatedNumber value={90} /> <span className="text-xs text-gray-400">NM</span>
                    </div>
                    <div className="text-[8px] xs:text-[9px] uppercase tracking-widest text-gray-400 mt-1 font-medium">Peak Torque</div>
                  </div>
                </div>
                <p className="text-gray-300 text-xs leading-relaxed">
                  Instant torque, real range, and a direct-drive motor built to keep the{' '}
                  <span className="text-white font-bold">{BIKES[activeBikeIndex].name}</span> moving when the trail gets serious.
                </p>
                <button
                  className="group/btn relative overflow-hidden rounded-full py-3 px-7 text-xs font-extrabold uppercase text-black mx-auto shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: BIKES[activeBikeIndex].color,
                    boxShadow: `0 0 25px ${BIKES[activeBikeIndex].color}cc, inset 0 1px 1px rgba(255,255,255,0.4)`,
                  }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-1.5 group-hover/btn:tracking-wider transition-all duration-300">
                    See Performance <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out" />
                </button>
              </div>
            </Fade>
          </div>
        </Section>

        {/* 3. Weight stat */}
        <Section id="weight">
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <Fade from="left">
              <div className="absolute top-44 left-16 flex flex-col gap-4 w-44">
                <div className="w-40 h-40 rounded-2xl overflow-hidden border border-white/10 bg-neutral-800">
                  <img
                    src="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=400&q=60"
                    alt="Trail"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-5 py-4">
                  <div className="text-white text-3xl font-semibold">
                    <AnimatedNumber value={32} suffix=" lbs" />
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-[10px] tracking-widest uppercase mt-2">
                    <BagIcon />
                    Approx. Weight
                  </div>
                </div>
              </div>
            </Fade>
            <Fade from="up" threshold={0.3}>
              <span className="absolute bottom-16 left-1/2 -translate-x-1/2 text-gray-400 text-[11px] tracking-[0.3em] uppercase whitespace-nowrap">
                Adaptable Performance
              </span>
            </Fade>
            <Fade from="right" threshold={0.3}>
              <div className="absolute top-44 right-16 max-w-xs text-right">
                <p className="text-gray-400 text-[11px] tracking-[0.3em] uppercase mb-3">
                  Featherlight Frame
                </p>
                <p className="text-gray-400 text-sm leading-relaxed">
                  A carbon monocoque shaves every unnecessary gram, so the{' '}
                  {BIKES[activeBikeIndex].name} climbs like a hardtail and descends like a downhill
                  rig — without the usual weight trade-off.
                </p>
              </div>
            </Fade>
            <Fade from="right" threshold={0.3}>
              <h2 className="font-display absolute bottom-24 right-16 text-white/70 text-4xl text-right leading-relaxed">
                Dominance on Two Wheels
              </h2>
            </Fade>
          </div>

          {/* Mobile Clean Layout with Ultra Hover & Active Touch Feedback */}
          <div className="md:hidden absolute top-12 xs:top-16 left-3 right-3 sm:left-6 sm:right-6 z-20">
            <Fade from="up">
              <div className="bg-black/85 backdrop-blur-xl border border-white/15 hover:border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-4 text-center transition-all duration-300 hover:scale-[1.01] cursor-pointer group hover:shadow-[0_15px_40px_rgba(239,68,68,0.25)]">
                <h2 className="font-display text-white text-xl xs:text-2xl sm:text-3xl tracking-tight group-hover:text-amber-400 transition-colors">
                  Dominance on Two Wheels
                </h2>
                <div className="flex items-center gap-4 bg-neutral-950/80 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 active:scale-95 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1502904550040-7534597429ae?w=400&q=60"
                    alt="Trail"
                    className="w-14 h-14 xs:w-16 xs:h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="text-left">
                    <div className="text-white text-xl xs:text-2xl font-bold">
                      <AnimatedNumber value={32} suffix=" lbs" />
                    </div>
                    <div className="text-[9px] xs:text-[10px] text-gray-400 uppercase tracking-wider flex items-center gap-1 mt-0.5 font-medium">
                      <BagIcon /> Approx. Weight
                    </div>
                  </div>
                </div>
                <div>
                  <p className="text-amber-400 text-[9px] xs:text-[10px] uppercase font-bold tracking-widest mb-1">
                    Featherlight Frame
                  </p>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    A carbon monocoque shaves every unnecessary gram, so the{' '}
                    <span className="text-white font-bold">{BIKES[activeBikeIndex].name}</span> climbs like a hardtail and descends like a downhill rig.
                  </p>
                </div>
              </div>
            </Fade>
          </div>
        </Section>

        {/* 4. Speed stat */}
        <Section id="speed">
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <Fade from="left">
              <div className="absolute top-44 left-16 flex flex-col gap-4 w-44">
                <div className="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-4 py-4">
                  <svg width="100%" height="30" viewBox="0 0 140 36" fill="none">
                    <path
                      d="M4 28 C 30 8, 50 30, 75 14 S 120 6, 136 10"
                      stroke="#c084fc"
                      strokeWidth="2"
                      fill="none"
                    />
                    <circle cx="4" cy="28" r="3" fill="#c084fc" />
                    <circle cx="136" cy="10" r="3" fill="#c084fc" />
                  </svg>
                  <div className="text-gray-400 text-[10px] tracking-widest mt-2">
                    03/03/2023 · 10:00 AM
                  </div>
                </div>
                <div className="rounded-2xl bg-white/[0.05] backdrop-blur-sm border border-white/10 px-5 py-4">
                  <div className="text-white text-3xl font-semibold">
                    <AnimatedNumber value={12} suffix="X" />
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-400 text-[10px] tracking-widest uppercase mt-2">
                    <GearIcon />
                    Speed Shifters
                  </div>
                </div>
              </div>
            </Fade>
            <Fade from="up" threshold={0.3}>
              <span className="absolute bottom-16 left-1/2 -translate-x-1/2 text-gray-400 text-[11px] tracking-[0.3em] uppercase whitespace-nowrap">
                Aggressive Geometry
              </span>
            </Fade>
            <Fade from="right" threshold={0.3}>
              <h2 className="font-display absolute bottom-24 right-16 text-white/80 text-4xl text-right leading-relaxed">
                Engineered
                <br />
                for the Extreme
              </h2>
            </Fade>
          </div>

          {/* Mobile Clean Layout with Ultra Hover & Active Touch Feedback */}
          <div className="md:hidden absolute top-12 xs:top-16 left-3 right-3 sm:left-6 sm:right-6 z-20">
            <Fade from="up">
              <div className="bg-black/85 backdrop-blur-xl border border-white/15 hover:border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-4 text-center transition-all duration-300 hover:scale-[1.01] cursor-pointer group hover:shadow-[0_15px_40px_rgba(239,68,68,0.25)]">
                <h2 className="font-display text-white text-xl xs:text-2xl sm:text-3xl tracking-tight group-hover:text-amber-400 transition-colors">
                  Engineered for the Extreme
                </h2>
                <div className="bg-neutral-950/80 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-300 active:scale-95 cursor-pointer flex items-center justify-around">
                  <div>
                    <div className="text-xl xs:text-2xl font-bold text-white">
                      <AnimatedNumber value={12} suffix="X" />
                    </div>
                    <div className="text-[9px] xs:text-[10px] text-gray-400 uppercase tracking-widest mt-0.5 flex items-center gap-1 justify-center font-medium">
                      <GearIcon /> Speed Shifters
                    </div>
                  </div>
                  <div className="w-px h-10 bg-white/10" />
                  <div className="text-left">
                    <div className="text-xs text-amber-400 font-bold uppercase tracking-wider">Aggressive Geometry</div>
                    <div className="text-[9px] xs:text-[10px] text-gray-400 mt-1">Tuned for extreme descent</div>
                  </div>
                </div>
              </div>
            </Fade>
          </div>
        </Section>

        {/* 5. Transition beat */}
        <Section id="transition">
          {/* Desktop Layout */}
          <div className="hidden md:block">
            <Fade from="left">
              <div className="absolute top-32 left-16 max-w-sm">
                <p className="text-gray-400 text-[11px] tracking-[0.3em] uppercase mb-3">
                  {BIKES[activeBikeIndex].name} — Under the Hood
                </p>
                <h2 className="font-display text-white text-4xl leading-tight mb-4">
                  Built From the
                  <br />
                  Ground Up
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">
                  Every tube, pivot, and bearing on the {BIKES[activeBikeIndex].name} is tuned as one
                  system — not bolted-on parts, but a frame designed around how it actually rides.
                </p>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  Hydroformed alloy meets a carbon front triangle, wrapped around a geometry
                  tested across hundreds of miles of real trail — not just a spec sheet.
                </p>
                <button
                  className="group/btn relative overflow-hidden rounded-full px-6 py-2.5 text-xs font-semibold tracking-wide uppercase text-white border transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    borderColor: `${BIKES[activeBikeIndex].color}80`,
                    boxShadow: `0 0 18px ${BIKES[activeBikeIndex].color}55`,
                  }}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    Learn More <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </span>
                  <span className="absolute inset-0 bg-white/10 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700" />
                </button>
              </div>
            </Fade>

            <Fade from="right">
              <div className="absolute top-32 right-16 w-64 flex flex-col items-end gap-4">
                <div className="w-full rounded-2xl bg-white/[0.05] backdrop-blur-md border border-white/10 p-5">
                  <div className="flex items-center gap-1.5 text-gray-400 text-[10px] tracking-widest uppercase mb-4">
                    <GearIcon />
                    Drivetrain Specs
                  </div>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-3">
                    {[
                      { num: 12, suffix: 'X', label: 'Speed Shifters' },
                      { num: 160, suffix: 'mm', label: 'Travel' },
                      { num: 29, suffix: '"', label: 'Wheel Size' },
                      { num: 13.2, suffix: 'kg', decimals: 1, label: 'Weight' },
                    ].map(({ num, suffix, decimals, label }) => (
                      <div key={label}>
                        <div className="text-white text-xl font-semibold">
                          <AnimatedNumber value={num} suffix={suffix} decimals={decimals || 0} />
                        </div>
                        <div className="text-gray-500 text-[9px] tracking-wide uppercase mt-1">{label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed text-right">
                  Precision-tuned components built to survive every drop, jump, and switchback.
                </p>
                <button
                  className="group/btn relative overflow-hidden rounded-full px-6 py-2.5 text-xs font-extrabold tracking-wide uppercase text-black transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    backgroundColor: BIKES[activeBikeIndex].color,
                    boxShadow: `0 0 22px ${BIKES[activeBikeIndex].color}99`,
                  }}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    View Full Specs <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out" />
                </button>
              </div>
            </Fade>
          </div>

          {/* Mobile Clean Layout with Ultra Hover & Active Touch Feedback */}
          <div className="md:hidden absolute top-12 xs:top-16 left-3 right-3 sm:left-6 sm:right-6 z-20">
            <Fade from="up">
              <div className="bg-black/85 backdrop-blur-xl border border-white/15 hover:border-white/40 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col gap-3.5 sm:gap-5 text-center max-h-[84vh] overflow-y-auto custom-scrollbar transition-all duration-300 hover:scale-[1.01] cursor-pointer group hover:shadow-[0_20px_50px_rgba(239,68,68,0.25)]">
                <div>
                  <p className="text-[10px] sm:text-xs text-amber-400 font-bold uppercase tracking-widest mb-1">
                    {BIKES[activeBikeIndex].name} — Under the Hood
                  </p>
                  <h2 className="font-display text-white text-xl xs:text-2xl sm:text-3xl tracking-tight mb-2 group-hover:text-amber-400 transition-colors">
                    Built From the Ground Up
                  </h2>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
                    Every tube, pivot, and bearing on the {BIKES[activeBikeIndex].name} is tuned as one system — designed around how it actually rides.
                  </p>
                </div>

                <div className="bg-neutral-950/90 rounded-xl sm:rounded-2xl border border-white/10 p-3 sm:p-4 hover:border-white/30 transition-all">
                  <div className="text-[10px] sm:text-xs text-gray-400 uppercase tracking-widest font-semibold mb-2.5 sm:mb-3.5 flex items-center justify-center gap-1.5">
                    <GearIcon /> Drivetrain Specifications
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 text-center">
                    <div className="bg-white/5 hover:bg-white/15 p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-white/20 transition-all duration-300 active:scale-95 cursor-pointer">
                      <div className="text-white text-base sm:text-lg font-bold">
                        <AnimatedNumber value={12} suffix="X" />
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-400 uppercase">Speed Shifters</div>
                    </div>
                    <div className="bg-white/5 hover:bg-white/15 p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-white/20 transition-all duration-300 active:scale-95 cursor-pointer">
                      <div className="text-white text-base sm:text-lg font-bold">
                        <AnimatedNumber value={160} suffix="mm" />
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-400 uppercase">Travel</div>
                    </div>
                    <div className="bg-white/5 hover:bg-white/15 p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-white/20 transition-all duration-300 active:scale-95 cursor-pointer">
                      <div className="text-white text-base sm:text-lg font-bold">
                        <AnimatedNumber value={29} suffix='"' />
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-400 uppercase">Wheel Size</div>
                    </div>
                    <div className="bg-white/5 hover:bg-white/15 p-2.5 sm:p-3 rounded-xl border border-white/5 hover:border-white/20 transition-all duration-300 active:scale-95 cursor-pointer">
                      <div className="text-white text-base sm:text-lg font-bold">
                        <AnimatedNumber value={13.2} suffix="kg" decimals={1} />
                      </div>
                      <div className="text-[9px] sm:text-[10px] text-gray-400 uppercase">Net Weight</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    onClick={() => handlePageChange('Shop')}
                    className="group/btn relative overflow-hidden flex-1 py-3 sm:py-3.5 px-6 sm:px-8 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider text-black transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-xl"
                    style={{
                      backgroundColor: BIKES[activeBikeIndex].color,
                      boxShadow: `0 0 25px ${BIKES[activeBikeIndex].color}cc, inset 0 1px 1px rgba(255,255,255,0.4)`,
                    }}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2 group-hover/btn:tracking-widest transition-all duration-300">
                      View Full Specs
                      <span className="group-hover/btn:translate-x-1.5 transition-transform duration-300">→</span>
                    </span>
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-in-out" />
                  </button>
                </div>
              </div>
            </Fade>
          </div>
        </Section>

        {/* 6. Brand story copy */}
        <Section id="story">
          <div className="absolute bottom-0 left-0 w-40 h-40 sm:w-64 sm:h-64 rounded-full bg-black/60 blur-3xl opacity-60" />
          <div className="absolute bottom-0 right-0 w-44 h-44 sm:w-72 sm:h-72 rounded-full bg-black/60 blur-3xl opacity-60" />
          
          <div className="hidden md:block">
            <Fade from="left">
              <div className="absolute top-52 left-16 max-w-[380px] text-white space-y-4 text-base leading-relaxed">
                <p className="text-white/90 font-medium">
                  the bike built for those who crave the thrill of the ride and
                  refuse to compromise on
                </p>
                <p className="text-gray-400">
                  performance. With advanced engineering, a rugged frame, and
                  aggressive style, Speactra is ready to conquer any terrain and
                  every trail. Experience power, precision, and control like
                  never before.
                </p>
              </div>
            </Fade>

            <Fade from="right">
              <div className="absolute top-52 right-16 max-w-[380px] text-white space-y-4 text-base leading-relaxed text-right">
                <p className="text-white/90 font-medium">
                  backed by a team obsessed with the details
                </p>
                <p className="text-gray-400">
                  From frame layup to final torque spec, every {BIKES[activeBikeIndex].name} is
                  hand-checked before it ships. Real support, real parts availability, and a
                  warranty that actually means something.
                </p>
              </div>
            </Fade>
          </div>

          <Fade from="up" threshold={0.3} className="w-full h-full">
            <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 sm:gap-6 px-5 text-center">
              <div className="md:hidden bg-black/80 backdrop-blur-xl border border-white/15 p-5 rounded-3xl mb-4 max-w-sm">
                <p className="text-white/90 font-semibold text-xs mb-2">
                  Built for those who refuse to compromise on performance.
                </p>
                <p className="text-gray-400 text-[11px] leading-relaxed">
                  Every {BIKES[activeBikeIndex].name} is hand-checked before it ships — real support, real parts, and a 5-year frame warranty.
                </p>
              </div>

              <h3 className="font-display text-white text-xl sm:text-2xl md:text-3xl text-center">
                Ready to <span style={{ color: BIKES[activeBikeIndex].color }}>Ride</span>?
              </h3>
              <button
                onClick={() => handlePageChange('Shop')}
                className="rounded-full px-6 sm:px-8 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white flex items-center gap-2 transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(239,68,68,0.5)] cursor-pointer"
                style={{ backgroundColor: BIKES[activeBikeIndex].color }}
              >
                Order Now
                <span>→</span>
              </button>
              <p className="text-gray-600 text-[10px] sm:text-xs tracking-widest uppercase mt-1 sm:mt-2">
                © 2026 Speactra — All Rights Reserved
              </p>
            </div>
          </Fade>
        </Section>

      </div>
      </div>
        </>
      )}
    </>
  );
}

