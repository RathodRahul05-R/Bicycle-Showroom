import { useState } from 'react';
import { directToWhatsAppOrder } from './utils/whatsapp';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, accentColor = '#ef4444' }) {
  const [isCheckoutDone, setIsCheckoutDone] = useState(false);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckoutWhatsApp = () => {
    directToWhatsAppOrder(cartItems);
    setIsCheckoutDone(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm animate-fadeIn font-sans">
      <div className="bg-neutral-900 border-l border-white/10 w-full max-w-full sm:max-w-md h-full flex flex-col justify-between p-4 sm:p-6 shadow-2xl relative text-white">
        {/* Header */}
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
            <h2 className="text-xl font-bold font-sans uppercase tracking-wider flex items-center gap-2">
              <span>Shopping Cart</span>
              <span className="text-xs bg-white/10 px-2.5 py-0.5 rounded-full text-gray-300">
                {cartItems.reduce((acc, item) => acc + item.quantity, 0)} items
              </span>
            </h2>
            <button
              onClick={() => {
                setIsCheckoutDone(false);
                onClose();
              }}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-red-600/80 hover:scale-110 flex items-center justify-center text-white cursor-pointer transition-all duration-300"
              title="Close Cart"
            >
              ✕
            </button>
          </div>

          {isCheckoutDone ? (
            <div className="text-center py-16 px-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center text-3xl mx-auto mb-4 animate-bounce">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">WhatsApp Redirected!</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Your order summary has been transferred to WhatsApp. Please complete your order message in WhatsApp.
              </p>
              <div className="bg-neutral-950 p-4 rounded-xl border border-white/10 text-xs text-left mb-6 space-y-1">
                <div>📦 Selected Items: <span className="text-white font-bold">{cartItems.length} Product(s)</span></div>
                <div>💳 Total Amount: <span className="text-emerald-400 font-bold">₹ {totalAmount.toLocaleString('en-IN')}.00</span></div>
                <div>💬 Channel: <span className="text-emerald-400 font-bold">WhatsApp Direct Order</span></div>
              </div>
              <button
                onClick={() => {
                  setIsCheckoutDone(false);
                  onClose();
                }}
                className="w-full py-3 bg-white text-black font-bold text-xs uppercase tracking-wider rounded-full hover:bg-gray-200 transition-all duration-300 hover:scale-105 cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="text-center py-20 text-gray-400">
              <div className="text-4xl mb-3">🛒</div>
              <p className="text-sm font-semibold text-white">Your cart is currently empty.</p>
              <p className="text-xs text-gray-500 mt-1">Browse our store and select products to buy now.</p>
            </div>
          ) : (
            <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-neutral-950 border border-white/10 hover:border-emerald-500/50 rounded-2xl p-3.5 flex items-center justify-between gap-3 transition-all duration-300 hover:scale-[1.01] group"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain bg-neutral-900 rounded-lg p-1 shrink-0 group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-white truncate group-hover:text-emerald-400 transition-colors">
                      {item.name}
                    </h4>
                    <div className="text-xs font-bold text-gray-300 mt-0.5">
                      ₹ {item.price.toLocaleString('en-IN')}.00
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-6 h-6 rounded bg-white/10 hover:bg-white/30 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold px-1.5">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-6 h-6 rounded bg-white/10 hover:bg-white/30 flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                      >
                        +
                      </button>

                      {/* Quick Buy Item Button on WhatsApp */}
                      <button
                        onClick={() => directToWhatsAppOrder(item)}
                        className="ml-auto text-[10px] bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600 hover:text-white px-2 py-0.5 rounded-full font-bold transition-all duration-300 cursor-pointer"
                        title="Buy only this product on WhatsApp"
                      >
                        Buy This 💬
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-gray-500 hover:text-red-400 text-xs p-1 cursor-pointer transition-colors"
                    title="Remove item"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary & WhatsApp Order Button */}
        {!isCheckoutDone && cartItems.length > 0 && (
          <div className="pt-4 border-t border-white/10 space-y-3">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Shipping & Doorstep Assembly</span>
              <span className="text-emerald-400 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between text-base font-bold text-white pt-1">
              <span>Total Amount</span>
              <span className="text-xl text-emerald-400">₹ {totalAmount.toLocaleString('en-IN')}.00</span>
            </div>
            
            <button
              onClick={handleCheckoutWhatsApp}
              className="w-full py-4 rounded-full font-bold text-sm text-white bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 transition-all duration-300 hover:scale-105 cursor-pointer mt-2 shadow-[0_0_25px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              <span>BUY NOW ON WHATSAPP</span>
              <span>💬</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
