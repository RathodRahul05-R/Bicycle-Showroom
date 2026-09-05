import { useState } from 'react';

const STORES = [
  {
    id: 'mumbai-bandra',
    name: 'Speactra Flagship Experience Center',
    city: 'Mumbai',
    area: 'Bandra West',
    address: '14th Road, Off Linking Road, Bandra West, Mumbai, Maharashtra 400050',
    phone: '+91 98200 12345',
    hours: 'Mon - Sun: 10:00 AM - 8:30 PM',
    status: 'Open Now',
    distance: '2.1 km',
    mapPos: { top: '48%', left: '38%' },
    services: ['Test Ride Available', 'Certified Service Center', 'Custom Carbon Fitting', 'Financing Available']
  },
  {
    id: 'bengaluru-indiranagar',
    name: 'Speactra Experience Hub',
    city: 'Bengaluru',
    area: 'Indiranagar',
    address: '100 Feet Road, 12th Main Corner, Indiranagar, Bengaluru, Karnataka 560038',
    phone: '+91 80 4123 9876',
    hours: 'Mon - Sat: 10:00 AM - 9:00 PM',
    status: 'Open Now',
    distance: '4.8 km',
    mapPos: { top: '70%', left: '46%' },
    services: ['Test Ride Available', 'Certified Service Center', 'E-Bike Charging Hub']
  },
  {
    id: 'delhi-cp',
    name: 'Speactra Concept Store',
    city: 'Delhi NCR',
    area: 'Connaught Place',
    address: 'Inner Circle, Block E, Connaught Place, New Delhi 110001',
    phone: '+91 11 2341 5678',
    hours: 'Mon - Sun: 10:30 AM - 8:00 PM',
    status: 'Open Now',
    distance: '5.3 km',
    mapPos: { top: '30%', left: '42%' },
    services: ['Test Ride Available', 'Flagship Lounge', 'Gear & Apparel Studio']
  },
  {
    id: 'pune-koregaon',
    name: 'Speactra Performance Lab',
    city: 'Pune',
    area: 'Koregaon Park',
    address: 'North Main Road, Lane 5, Koregaon Park, Pune, Maharashtra 411001',
    phone: '+91 98900 87654',
    hours: 'Tue - Sun: 10:00 AM - 8:00 PM',
    status: 'Open Now',
    distance: '3.5 km',
    mapPos: { top: '52%', left: '40%' },
    services: ['Test Ride Available', 'Biomechanical Bike Fitting', 'Suspension Service']
  },
  {
    id: 'hyderabad-jubilee',
    name: 'Speactra Bike Studio',
    city: 'Hyderabad',
    area: 'Jubilee Hills',
    address: 'Road No. 36, Near Metro Station, Jubilee Hills, Hyderabad, Telangana 500033',
    phone: '+91 40 6789 1234',
    hours: 'Mon - Sun: 10:00 AM - 8:00 PM',
    status: 'Open Now',
    distance: '6.2 km',
    mapPos: { top: '58%', left: '48%' },
    services: ['Test Ride Available', 'Certified Mechanics', 'E-Bike Hub']
  },
  {
    id: 'chennai-nungambakkam',
    name: 'Speactra Urban Hub',
    city: 'Chennai',
    area: 'Nungambakkam',
    address: 'Khader Nawaz Khan Road, Nungambakkam, Chennai, Tamil Nadu 600034',
    phone: '+91 44 2833 4567',
    hours: 'Mon - Sat: 10:00 AM - 8:30 PM',
    status: 'Open Now',
    distance: '7.0 km',
    mapPos: { top: '72%', left: '52%' },
    services: ['Test Ride Available', 'Official Retailer', 'Quick Tune-Up']
  }
];

const CITIES = ['All Cities', 'Mumbai', 'Delhi NCR', 'Bengaluru', 'Pune', 'Hyderabad', 'Chennai'];

export default function FindStorePage({ accentColor = '#ef4444' }) {
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStore, setActiveStore] = useState(STORES[0]);
  const [bookingModalStore, setBookingModalStore] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingDetails, setBookingDetails] = useState({
    model: 'BSA Platoon',
    date: '2026-08-16',
    time: '11:00 AM',
    name: '',
    phone: '',
  });

  const filteredStores = STORES.filter((store) => {
    const matchesCity = selectedCity === 'All Cities' || store.city === selectedCity;
    const matchesQuery =
      store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      store.address.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesQuery;
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    setBookingSuccess(true);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-12 relative font-sans">
      {/* Glow Effect */}
      <div
        className="absolute top-20 right-1/4 w-[600px] h-[300px] rounded-full blur-[160px] pointer-events-none opacity-20"
        style={{ backgroundColor: accentColor }}
      />

      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-gray-400 font-semibold mb-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
          Store Locator & Experience Hubs
        </div>
        <h1 className="text-3xl sm:text-5xl font-display uppercase tracking-wider text-white">
          Find A <span style={{ color: accentColor }}>Speactra</span> Store
        </h1>
        <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-2xl">
          Visit an official Speactra Experience Hub to test ride our flagship bicycles, receive custom bike fittings, or consult with certified technicians.
        </p>
      </div>

      {/* Filters Bar Box with Hover Effects */}
      <div className="max-w-7xl mx-auto mb-8 bg-neutral-900/90 border border-white/10 hover:border-red-500/40 rounded-3xl p-4 sm:p-6 flex flex-col md:flex-row gap-4 items-center justify-between shadow-2xl backdrop-blur-xl transition-all duration-300">
        <div className="relative w-full md:w-96 group">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-red-400 transition-colors"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
            <circle cx="12" cy="10" r="3"></circle>
          </svg>
          <input
            type="text"
            placeholder="Search by city, area or landmark..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-neutral-950 border border-white/15 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-red-500/60 focus:ring-1 focus:ring-red-500/60 transition-all shadow-inner"
          />
        </div>

        <div className="flex items-center gap-2.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer ${
                selectedCity === city
                  ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white font-extrabold shadow-[0_0_15px_rgba(239,68,68,0.5)] scale-105'
                  : 'bg-neutral-950 text-gray-400 border border-white/10 hover:text-white hover:border-white/30 hover:scale-105 hover:bg-neutral-800'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Split Main View */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Store List Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between text-xs text-gray-400 px-1">
            <span>Showing {filteredStores.length} Speactra Stores</span>
            <span>Click card to view map location</span>
          </div>

          {filteredStores.length === 0 ? (
            <div className="bg-neutral-900/50 rounded-2xl border border-white/10 p-12 text-center">
              <p className="text-gray-400">No stores found matching your search.</p>
            </div>
          ) : (
            filteredStores.map((store) => {
              const isSelected = activeStore.id === store.id;
              return (
                <div
                  key={store.id}
                  onClick={() => setActiveStore(store)}
                  className={`bg-gradient-to-b from-neutral-900/95 via-neutral-950/95 to-black rounded-3xl p-6 sm:p-7 border transition-all duration-500 cursor-pointer relative group overflow-hidden ${
                    isSelected
                      ? 'border-red-500 bg-neutral-900/95 shadow-[0_10px_35px_rgba(239,68,68,0.3)] scale-[1.01]'
                      : 'border-white/10 hover:border-red-500/50 hover:shadow-[0_15px_40px_rgba(239,68,68,0.2)] hover:-translate-y-2 hover:scale-[1.015]'
                  }`}
                >
                  {/* Sheen sweep animation on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none" />

                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3 relative z-10">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400 bg-amber-950/70 border border-amber-700/60 px-3 py-0.5 rounded-full shadow-sm">
                          {store.city}
                        </span>
                        <span className="text-xs text-emerald-400 flex items-center gap-1.5 font-bold">
                          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          {store.status}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold font-sans text-white mt-2 group-hover:text-red-400 transition-colors tracking-tight">
                        {store.name}
                      </h3>
                    </div>
                    <span className="text-xs font-bold text-gray-300 bg-white/10 border border-white/15 px-3 py-1 rounded-full w-fit shrink-0 font-mono">
                      📍 {store.distance} away
                    </span>
                  </div>

                  <p className="text-sm text-gray-300 leading-relaxed mb-4 relative z-10">
                    {store.address}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-300 mb-4 bg-neutral-950/80 p-3.5 rounded-2xl border border-white/10 group-hover:border-white/20 transition-colors relative z-10">
                    <div className="flex items-center gap-1.5">
                      <span>📞</span>
                      <span className="text-white font-medium">{store.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span>🕒</span>
                      <span className="text-white font-medium">{store.hours}</span>
                    </div>
                  </div>

                  {/* Service tags with hover highlight */}
                  <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                    {store.services.map((srv) => (
                      <span
                        key={srv}
                        className="text-[11px] font-medium bg-white/5 text-gray-300 border border-white/10 hover:border-white/30 hover:bg-white/15 hover:text-white px-3 py-1 rounded-lg transition-all duration-300 cursor-default"
                      >
                        ✓ {srv}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 relative z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setBookingModalStore(store);
                        setBookingSuccess(false);
                      }}
                      className="py-2.5 px-5 rounded-full text-xs font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer shadow-[0_0_15px_rgba(239,68,68,0.4)] hover:shadow-[0_0_25px_rgba(239,68,68,0.7)]"
                      style={{ backgroundColor: accentColor }}
                    >
                      🚲 Book Test Ride
                    </button>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        store.name + ' ' + store.address
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="py-2.5 px-4 rounded-full text-xs font-semibold bg-neutral-800 hover:bg-white hover:text-black text-white border border-white/15 transition-all duration-300 hover:scale-105 cursor-pointer"
                    >
                      🗺️ Get Directions
                    </a>
                    <a
                      href={`tel:${store.phone}`}
                      onClick={(e) => e.stopPropagation()}
                      className="py-2.5 px-4 rounded-full text-xs font-semibold bg-neutral-800 hover:bg-white hover:text-black text-white border border-white/15 transition-all duration-300 hover:scale-105 cursor-pointer ml-auto"
                    >
                      📞 Call Store
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Right Interactive Visual Map Panel (5 cols) */}
        <div className="lg:col-span-5 sticky top-28">
          <div className="bg-gradient-to-b from-neutral-900 via-neutral-950 to-black border border-white/15 hover:border-red-500/50 rounded-3xl p-6 shadow-2xl relative overflow-hidden transition-all duration-500 group">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-3">
              <h3 className="font-bold text-base uppercase tracking-wider text-white flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                Speactra Map View
              </h3>
              <span className="text-xs text-gray-400 font-medium">Interactive Map</span>
            </div>

            {/* Stylized Map Viewport */}
            <div className="relative w-full h-[460px] bg-[#12141c] rounded-2xl overflow-hidden border border-white/10 flex items-center justify-center">
              {/* Map background grid pattern */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
                  backgroundSize: '24px 24px',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/40 pointer-events-none" />

              {/* Stylized India map outline visual */}
              <svg viewBox="0 0 100 100" className="w-full h-full opacity-25 p-4 stroke-white/40 fill-white/5">
                <path d="M40 15 L50 22 L60 30 L55 45 L65 60 L50 85 L40 75 L30 55 L35 35 Z" strokeWidth="1" />
              </svg>

              {/* Store Map Pins */}
              {STORES.map((s) => {
                const isActivePin = s.id === activeStore.id;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveStore(s)}
                    style={{ top: s.mapPos.top, left: s.mapPos.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 cursor-pointer z-20 group/pin ${
                      isActivePin ? 'scale-125 z-30' : 'hover:scale-125 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="relative flex flex-col items-center">
                      <div
                        className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-lg border-2 border-white transition-transform group-hover/pin:scale-110"
                        style={{
                          backgroundColor: isActivePin ? accentColor : '#334155',
                          boxShadow: isActivePin ? `0 0 18px ${accentColor}` : 'none',
                        }}
                      >
                        📍
                      </div>
                      <span className="text-[10px] bg-black/90 text-white font-bold px-2.5 py-0.5 rounded-full shadow-lg whitespace-nowrap mt-1 border border-white/10 group-hover/pin:border-red-500">
                        {s.area}
                      </span>
                    </div>
                  </button>
                );
              })}

              {/* Selected Store Active Card Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-xl border border-white/20 hover:border-red-500/50 p-4.5 rounded-2xl shadow-2xl z-30 animate-fadeIn transition-all duration-300">
                <div className="text-[10px] text-amber-400 font-bold uppercase tracking-wider mb-1">
                  Selected Location
                </div>
                <div className="font-bold text-sm text-white">{activeStore.name}</div>
                <div className="text-xs text-gray-400 mt-1 line-clamp-1">📍 {activeStore.address}</div>
                <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/10 text-xs">
                  <span className="text-emerald-400 font-semibold">{activeStore.phone}</span>
                  <button
                    onClick={() => {
                      setBookingModalStore(activeStore);
                      setBookingSuccess(false);
                    }}
                    className="text-xs font-bold text-white px-3.5 py-1.5 rounded-full cursor-pointer transition-all duration-300 hover:scale-105 shadow-md"
                    style={{ backgroundColor: accentColor }}
                  >
                    Book Test Ride
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOOK TEST RIDE MODAL */}
      {bookingModalStore && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-neutral-900 border border-white/20 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative text-white">
            <button
              onClick={() => setBookingModalStore(null)}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer"
            >
              ✕
            </button>

            {!bookingSuccess ? (
              <div>
                <div className="text-xs uppercase font-semibold tracking-wider text-amber-400 mb-1">
                  Speactra Experience Hub
                </div>
                <h3 className="text-2xl font-bold font-sans text-white mb-2">
                  Book a Test Ride
                </h3>
                <p className="text-xs text-gray-400 mb-6">
                  Experience the power & precision of Speactra at <strong className="text-white">{bookingModalStore.name}</strong>.
                </p>

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">Select Bicycle Model</label>
                    <select
                      value={bookingDetails.model}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, model: e.target.value })}
                      className="w-full bg-neutral-950 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none cursor-pointer"
                    >
                      <option value="BSA Platoon">BSA Platoon (₹ 5,299.00)</option>
                      <option value="Hercules Geolander">Hercules Geolander (₹ 12,031.00)</option>
                      <option value="Montra Timba">Montra Timba (₹ 16,856.00)</option>
                      <option value="Montra Downtown">Montra Downtown (₹ 23,012.00)</option>
                      <option value="Speactra Ridge Carbon">Speactra Ridge Carbon Pro (₹ 1,45,000.00)</option>
                      <option value="Speactra Vortex E-Bike">Speactra Vortex E-Performance (₹ 1,89,900.00)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">Preferred Date</label>
                      <input
                        type="date"
                        required
                        value={bookingDetails.date}
                        onChange={(e) => setBookingDetails({ ...bookingDetails, date: e.target.value })}
                        className="w-full bg-neutral-950 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">Time Slot</label>
                      <select
                        value={bookingDetails.time}
                        onChange={(e) => setBookingDetails({ ...bookingDetails, time: e.target.value })}
                        className="w-full bg-neutral-950 border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none cursor-pointer"
                      >
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="01:00 PM">01:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="06:30 PM">06:30 PM</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={bookingDetails.name}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, name: e.target.value })}
                      className="w-full bg-neutral-950 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-gray-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={bookingDetails.phone}
                      onChange={(e) => setBookingDetails({ ...bookingDetails, phone: e.target.value })}
                      className="w-full bg-neutral-950 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-bold text-sm text-black transition-transform hover:scale-105 cursor-pointer mt-4"
                    style={{ backgroundColor: accentColor, color: '#ffffff' }}
                  >
                    Confirm Booking Reservation
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-6">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-3xl mx-auto mb-4 animate-bounce">
                  ✓
                </div>
                <h3 className="text-2xl font-bold font-sans text-white mb-2">
                  Test Ride Confirmed!
                </h3>
                <p className="text-sm text-gray-300 mb-6">
                  Thank you <strong className="text-white">{bookingDetails.name}</strong>. Your test ride slot for the <strong className="text-white">{bookingDetails.model}</strong> has been reserved.
                </p>
                <div className="bg-neutral-950 p-4 rounded-2xl border border-white/10 text-xs text-left space-y-2 mb-6 text-gray-300">
                  <div>📍 Location: <span className="text-white font-medium">{bookingModalStore.name}</span></div>
                  <div>📅 Date & Time: <span className="text-white font-medium">{bookingDetails.date} at {bookingDetails.time}</span></div>
                  <div>🎫 Booking Reference: <span className="text-amber-400 font-mono font-bold">SPC-{Math.floor(100000 + Math.random() * 900000)}</span></div>
                </div>
                <button
                  onClick={() => setBookingModalStore(null)}
                  className="w-full py-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  Close & Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
