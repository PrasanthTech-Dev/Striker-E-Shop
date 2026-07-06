import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Heart, Sun, Moon, Sparkles, Menu, X, Trash2, Plus, Minus, CreditCard } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const { cart, cartItemCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();
  const { wishlist } = useWishlist();
  const { addToast } = useToast();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleCheckout = () => {
    if (cart.length === 0) {
      addToast('Your cart is empty!', 'warning');
      return;
    }
    addToast('Order placed successfully! Frontend mockup only.', 'success');
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 h-[70px] bg-bg-card/85 backdrop-blur-lg border-b border-border-card shadow-lg z-50 flex items-center transition-colors duration-300">
        <div className="max-w-6xl w-full mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-heading font-bold text-lg text-text-main">
            <Sparkles size={24} className="text-brand-primary" />
            <span>Striker E-Shop</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive 
                  ? "text-brand-primary text-sm font-semibold relative py-1 after:content-[''] after:absolute after:-bottom-[23px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-primary" 
                  : "text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 py-1"
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                isActive 
                  ? "text-brand-primary text-sm font-semibold relative py-1 after:content-[''] after:absolute after:-bottom-[23px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-primary" 
                  : "text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 py-1"
              }
            >
              Products
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive 
                  ? "text-brand-primary text-sm font-semibold relative py-1 after:content-[''] after:absolute after:-bottom-[23px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-primary" 
                  : "text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 py-1"
              }
            >
              About
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive 
                  ? "text-brand-primary text-sm font-semibold relative py-1 after:content-[''] after:absolute after:-bottom-[23px] after:left-0 after:right-0 after:h-[2px] after:bg-brand-primary" 
                  : "text-text-muted hover:text-text-main text-sm font-medium transition-colors duration-200 py-1"
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Theme toggle */}
            <button 
              onClick={toggleTheme} 
              className="text-text-main flex items-center justify-center w-9 h-9 rounded-full border border-border-card bg-transparent hover:bg-border-card transition-all duration-300 hover:scale-110 active:scale-90 group/theme cursor-pointer" 
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon size={18} className="transition-transform duration-500 group-hover/theme:rotate-[360deg]" /> : <Sun size={18} className="transition-transform duration-500 group-hover/theme:rotate-[180deg]" />}
            </button>

            {/* Wishlist Link */}
            <Link 
              to="/products" 
              className="text-text-main flex items-center justify-center w-9 h-9 rounded-full border border-border-card bg-transparent hover:bg-border-card transition-all duration-300 hover:scale-110 active:scale-90 group/wishlist relative" 
              aria-label="Wishlist"
              onClick={() => {
                if (wishlist.length === 0) {
                  addToast('Your wishlist is empty! Add products to see them here.', 'info');
                } else {
                  addToast(`Viewing wishlist (${wishlist.length} items)`, 'info');
                }
              }}
            >
              <Heart size={18} className="transition-transform duration-300 group-hover/wishlist:scale-110" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scale-in">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon Toggle */}
            <button 
              onClick={() => setIsCartOpen(true)}
              className="text-text-main flex items-center justify-center w-9 h-9 rounded-full border border-border-card bg-transparent hover:bg-border-card transition-all duration-300 hover:scale-110 active:scale-90 group/cart relative cursor-pointer"
              aria-label="Open cart"
            >
              <ShoppingCart size={18} className="transition-transform duration-300 group-hover/cart:scale-110 group-hover/cart:-rotate-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-scale-in">
                  {cartItemCount}
                </span>
              )}
            </button>

            {/* Auth Button (Desktop Only) */}
            <Link 
              to="/login" 
              className="hidden md:block bg-brand-primary hover:bg-brand-primary-hover text-white px-5 py-1.5 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-sm hover:shadow-[0_4px_12px_rgba(99,102,241,0.35)]"
            >
              Log In
            </Link>

            {/* Hamburger menu for mobile */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-text-main flex items-center justify-center w-9 h-9 rounded-full border border-border-card hover:bg-border-card transition-all duration-300"
              aria-label="Open menu"
            >
              {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-[70px] bg-bg-base/95 backdrop-blur-md z-40 md:hidden flex flex-col p-6 gap-6 transition-all duration-300 animate-slide-in-down">
          <NavLink 
            to="/" 
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) => 
              isActive ? "text-brand-primary text-lg font-bold border-b border-border-card pb-2" : "text-text-muted hover:text-text-main text-lg font-semibold border-b border-border-card pb-2"
            }
          >
            Home
          </NavLink>
          <NavLink 
            to="/products" 
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) => 
              isActive ? "text-brand-primary text-lg font-bold border-b border-border-card pb-2" : "text-text-muted hover:text-text-main text-lg font-semibold border-b border-border-card pb-2"
            }
          >
            Products
          </NavLink>
          <NavLink 
            to="/about" 
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) => 
              isActive ? "text-brand-primary text-lg font-bold border-b border-border-card pb-2" : "text-text-muted hover:text-text-main text-lg font-semibold border-b border-border-card pb-2"
            }
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            onClick={() => setIsMobileMenuOpen(false)}
            className={({ isActive }) => 
              isActive ? "text-brand-primary text-lg font-bold border-b border-border-card pb-2" : "text-text-muted hover:text-text-main text-lg font-semibold border-b border-border-card pb-2"
            }
          >
            Contact
          </NavLink>
          <Link 
            to="/login"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-brand-primary hover:bg-brand-primary-hover text-white text-center py-3 rounded-lg font-bold transition shadow"
          >
            Log In
          </Link>
        </div>
      )}

      {/* Cart Sidebar Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setIsCartOpen(false)}
          ></div>

          {/* Drawer Body */}
          <div className="relative w-full max-w-md bg-bg-card border-l border-border-card h-full flex flex-col shadow-2xl animate-slide-in-right pointer-events-auto">
            {/* Header */}
            <div className="p-6 border-b border-border-card flex justify-between items-center">
              <h3 className="font-heading font-bold text-lg text-text-main flex items-center gap-2">
                <ShoppingCart size={22} className="text-brand-primary" />
                Your Shopping Cart ({cartItemCount})
              </h3>
              <button 
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full border border-border-card hover:bg-border-card flex items-center justify-center text-text-muted hover:text-text-main transition"
              >
                <X size={18} />
              </button>
            </div>

            {/* Item List */}
            <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center gap-3">
                  <div className="text-4xl text-text-muted">🛒</div>
                  <h4 className="font-semibold text-text-main">Your cart is empty</h4>
                  <p className="text-xs text-text-muted max-w-[240px]">Add some of our premium acoustic and peripheral gear to get started.</p>
                  <button 
                    onClick={() => { setIsCartOpen(false); }}
                    className="mt-2 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary hover:text-white px-5 py-2 rounded-lg font-bold text-xs transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Browse Catalog
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex gap-4 p-3 bg-bg-base/50 border border-border-card rounded-lg items-center"
                  >
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-16 h-16 rounded object-cover border border-border-card shrink-0 bg-white/[0.02]"
                    />
                    <div className="flex-grow min-w-0">
                      <h4 className="text-xs font-bold text-text-main truncate">{item.name}</h4>
                      <p className="text-[11px] text-brand-primary font-semibold mt-0.5">₹{item.price.toFixed(2)}</p>
                      
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2.5 mt-2">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-5 h-5 rounded border border-border-card bg-bg-card hover:bg-border-card hover:border-brand-primary/30 flex items-center justify-center text-xs text-text-muted hover:text-text-main transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-xs text-text-main font-semibold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-5 h-5 rounded border border-border-card bg-bg-card hover:bg-border-card hover:border-brand-primary/30 flex items-center justify-center text-xs text-text-muted hover:text-text-main transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                    </div>
                    <button 
                      onClick={() => {
                        removeFromCart(item.id);
                        addToast(`Removed "${item.name}" from cart`, 'info');
                      }}
                      className="text-text-muted hover:text-red-500 w-8 h-8 rounded border border-transparent hover:border-red-500/10 hover:bg-red-500/5 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-90 shrink-0 group/trash cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 size={16} className="transition-transform duration-300 group-hover/trash:rotate-12" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-border-card bg-bg-base/30 flex flex-col gap-4">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-text-muted">Subtotal:</span>
                  <span className="text-text-main font-heading font-bold text-lg">₹{cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="bg-brand-primary hover:bg-brand-primary-hover text-white py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg transition-all duration-300 hover:shadow-brand-primary/30 hover:scale-[1.02] active:scale-[0.98] w-full cursor-pointer"
                >
                  <CreditCard size={18} /> Checkout Order
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
