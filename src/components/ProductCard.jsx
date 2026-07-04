import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  const isFavorite = isInWishlist(product.id);

  return (
    <Link 
      to={`/products/${product.id}`}
      className="group block bg-bg-card border border-border-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-primary/45 animate-fade-in cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative aspect-square bg-white/[0.02] overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
        />
        
        {/* Wishlist Icon */}
        <button 
          className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-bg-card border border-border-card text-text-main flex items-center justify-center shadow-md transition-all duration-300 hover:scale-110 z-10 ${
            isFavorite ? 'border-red-500/20 bg-red-500/5' : ''
          }`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
            addToast(
              isFavorite 
                ? `Removed "${product.name}" from wishlist` 
                : `Added "${product.name}" to wishlist`, 
              'success'
            );
          }}
          aria-label="Add to wishlist"
        >
          <Heart size={18} fill={isFavorite ? 'var(--danger-color, #ef4444)' : 'none'} className={isFavorite ? 'text-red-500' : ''} />
        </button>

        {/* Quick Add Overlay */}
        <button 
          className="absolute bottom-0 left-0 right-0 bg-brand-primary hover:bg-brand-primary-hover text-white py-3 font-semibold text-sm flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-10"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product, 1);
            addToast(`Added "${product.name}" to cart`, 'success');
          }}
        >
          <ShoppingCart size={16} /> Add to Cart
        </button>
      </div>

      {/* Info Section */}
      <div className="p-5">
        <span className="text-xs uppercase tracking-wider text-brand-primary font-semibold">{product.category}</span>
        <h3 className="text-base text-text-main font-semibold mt-1 mb-2.5 truncate leading-snug">{product.name}</h3>

        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center gap-1">
            <Star size={14} className="fill-brand-accent text-brand-accent" />
            <span className="text-xs font-semibold text-text-main">{product.rating}</span>
          </div>
          <span className="text-xs text-text-muted">({product.reviews})</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="text-lg font-bold text-text-main font-heading">₹{product.price.toFixed(2)}</span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
