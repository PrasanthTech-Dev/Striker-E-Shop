import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../context/ToastContext';
import { DetailsSkeleton } from '../components/SkeletonLoader';
import { ShoppingBag, Heart, Star, ChevronLeft, ChevronRight, ShieldCheck, Truck } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { addToast } = useToast();

  const product = products.find(p => p.id === parseInt(id));
  const images = product?.images || (product ? [product.image] : []);
  const defaultIdx = product ? images.indexOf(product.image) : 0;

  const [quantity, setQuantity] = useState(1);
  const [activeImageIdx, setActiveImageIdx] = useState(defaultIdx !== -1 ? defaultIdx : 0);
  const [activeTab, setActiveTab] = useState('description');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate network fetching on ID mount
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
      if (product) {
        const index = images.indexOf(product.image);
        setActiveImageIdx(index !== -1 ? index : 0);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, [id]);

  if (isLoading) {
    return <DetailsSkeleton />;
  }

  if (!product) {
    return (
      <div className="text-center py-20 flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-text-main">Product Not Found</h2>
        <button 
          onClick={() => navigate('/products')} 
          className="bg-brand-primary hover:bg-brand-primary-hover text-white px-6 py-2.5 rounded-lg font-semibold shadow hover:scale-105 active:scale-95 transition-all duration-300 hover:shadow-[0_4px_12px_rgba(99,102,241,0.3)] cursor-pointer"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const isFavorite = isInWishlist(product.id);

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="max-w-[1000px] mx-auto py-5 animate-slide-up">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center gap-1.5 text-sm text-text-muted hover:text-text-main mb-6 transition-all duration-300 hover:-translate-x-1 group/back cursor-pointer"
      >
        <ChevronLeft size={20} className="transition-transform duration-300 group-hover/back:-translate-x-0.5" /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* Left: Product Image Slider / Carousel */}
        <div className="flex flex-col gap-4">
          <div className="relative bg-bg-card border border-border-card rounded-xl overflow-hidden aspect-square shadow-2xl group transition-all duration-300 hover:scale-[1.01]">
            <img 
              key={activeImageIdx}
              src={images[activeImageIdx]} 
              alt={`${product.name} preview ${activeImageIdx + 1}`} 
              className="w-full h-full object-cover animate-fade-in"
            />
            
            {/* Slider Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 hover:scale-110 active:scale-90 transition opacity-0 group-hover:opacity-100 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/10 flex items-center justify-center text-white hover:bg-black/80 hover:scale-110 active:scale-90 transition opacity-0 group-hover:opacity-100 cursor-pointer"
                  aria-label="Next image"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Selectors */}
          {images.length > 1 && (
            <div className="flex gap-3 justify-center">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 bg-bg-card transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                    activeImageIdx === idx ? 'border-brand-primary' : 'border-border-card opacity-60 hover:opacity-100 hover:border-brand-primary/40'
                  }`}
                >
                  <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info Section */}
        <div className="flex flex-col items-start">
          <span className="text-sm uppercase tracking-wider text-brand-primary font-semibold mb-2">{product.category}</span>
          <h1 className="text-3xl font-heading font-extrabold leading-tight text-text-main mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  size={16} 
                  fill={i < Math.floor(product.rating) ? 'var(--color-brand-accent)' : 'none'}
                  className={i < Math.floor(product.rating) ? 'text-brand-accent' : 'text-text-muted'}
                />
              ))}
            </div>
            <span className="font-semibold text-sm text-text-main">{product.rating}</span>
            <span className="text-text-muted text-xs">({product.reviews} customer reviews)</span>
          </div>

          <div className="text-3xl font-bold text-text-main font-heading mb-6">₹{product.price.toFixed(2)}</div>

          {/* Tabbed Info area */}
          <div className="w-full border-b border-border-card mb-6 flex gap-6 text-sm">
            <button
              onClick={() => setActiveTab('description')}
              className={`pb-3 font-semibold transition-all duration-300 hover:text-text-main hover:scale-105 active:scale-95 cursor-pointer ${
                activeTab === 'description' ? 'border-b-2 border-brand-primary text-brand-primary' : 'text-text-muted'
              }`}
            >
              Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`pb-3 font-semibold transition-all duration-300 hover:text-text-main hover:scale-105 active:scale-95 cursor-pointer ${
                activeTab === 'specs' ? 'border-b-2 border-brand-primary text-brand-primary' : 'text-text-muted'
              }`}
            >
              Specifications
            </button>
          </div>

          <div className="w-full min-h-[120px] mb-8">
            {activeTab === 'description' ? (
              <p key="desc" className="text-text-muted text-sm leading-relaxed animate-fade-in">{product.description}</p>
            ) : (
              <div key="specs" className="border border-border-card rounded-lg overflow-hidden text-sm bg-bg-card/50 animate-fade-in">
                {Object.entries(product.specs || {}).map(([key, value]) => (
                  <div key={key} className="grid grid-cols-2 p-3 border-b border-border-card/50 last:border-0">
                    <span className="text-text-muted font-medium">{key}</span>
                    <span className="text-text-main font-semibold">{value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4 w-full pb-8 border-b border-border-card mb-8">
            <div className="flex items-center border border-border-card rounded-lg bg-bg-card overflow-hidden">
              <button 
                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                className="w-10 h-11 text-lg flex items-center justify-center text-text-main hover:bg-border-card transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
              >
                -
              </button>
              <span className="px-4 font-semibold text-text-main">{quantity}</span>
              <button 
                onClick={() => setQuantity(q => q + 1)}
                className="w-10 h-11 text-lg flex items-center justify-center text-text-main hover:bg-border-card transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
              >
                +
              </button>
            </div>

            <button 
              onClick={() => {
                addToCart(product, quantity);
                addToast(`Added ${quantity}x "${product.name}" to cart`, 'success');
              }} 
              className="flex-grow bg-brand-primary hover:bg-brand-primary-hover text-white h-11 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] hover:shadow-[0_4px_16px_rgba(99,102,241,0.35)] shadow-sm cursor-pointer"
            >
              <ShoppingBag size={20} /> Add to Cart
            </button>

            <button 
              onClick={() => {
                toggleWishlist(product);
                addToast(
                  isFavorite 
                    ? `Removed "${product.name}" from wishlist` 
                    : `Added "${product.name}" to wishlist`, 
                  'success'
                );
              }} 
              className={`w-11 h-11 rounded-lg border border-border-card flex items-center justify-center text-text-main transition-all duration-300 hover:scale-110 active:scale-90 hover:bg-border-card cursor-pointer ${
                isFavorite ? 'border-red-500/20 bg-red-500/5 text-red-500' : ''
              }`}
            >
              <Heart size={20} fill={isFavorite ? 'var(--danger-color, #ef4444)' : 'none'} className={isFavorite ? 'animate-heart-bounce' : 'transition-transform duration-300'} />
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-col gap-4 w-full">
            <div className="flex gap-3 items-start">
              <Truck size={18} className="text-brand-primary mt-1" />
              <div>
                <h4 className="text-sm font-semibold text-text-main">Free Shipping</h4>
                <p className="text-xs text-text-muted">Delivery in 2-3 business days.</p>
              </div>
            </div>
            <div className="flex gap-3 items-start">
              <ShieldCheck size={18} className="text-brand-primary mt-1" />
              <div>
                <h4 className="text-sm font-semibold text-text-main">Secure Payments</h4>
                <p className="text-xs text-text-muted">SSL encrypted checkout.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
