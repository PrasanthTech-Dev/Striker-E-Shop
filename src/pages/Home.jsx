import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

// Import Home page assets
import homeImg1 from '../assets/Home page1.webp';
import homeImg2 from '../assets/Home page 2.webp';
import homeImg3 from '../assets/Home page 3.jpg';
import deliveryIcon from '../assets/free-delivery.png';
import shieldIcon from '../assets/shield.png';
import returnIcon from '../assets/product-return.png';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured);
  const homeSlides = [
    {
      image: homeImg1,
      badge: "Exclusive Audio Series",
      title: "Sound Designed For Pros",
      desc: "Engineered with precision drivers and advanced noise-canceling acoustics to deliver pristine clarity."
    },
    {
      image: homeImg2,
      badge: "Street Audio Collection",
      title: "Loud sound\nNo limits",
      desc: "Street-ready audio gear built different — for the ones who turn heads."
    },
    {
      image: homeImg3,
      badge: "Smart Wearables Collection",
      title: "Smartwatches",
      desc: "Think Smart, Wear Smarter"
    }
  ];

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);

  // Auto-play slider interval
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % homeSlides.length);
    }, 4500);
    return () => clearInterval(slideTimer);
  }, [homeSlides.length]);

  const handleNextSlide = () => {
    setActiveSlideIdx((prev) => (prev + 1) % homeSlides.length);
  };

  const handlePrevSlide = () => {
    setActiveSlideIdx((prev) => (prev - 1 + homeSlides.length) % homeSlides.length);
  };

  return (
    <div className="flex flex-col gap-20 transition-colors duration-300 animate-slide-up">
      {/* Dynamic Hero Slider Section */}
      <section className="relative bg-bg-card border border-border-card rounded-2xl overflow-hidden shadow-2xl h-[450px] md:h-[500px] flex items-center group">
        
        {/* Slides */}
        {homeSlides.map((slide, idx) => (
          <div 
            key={idx}
            className={`absolute inset-0 grid grid-cols-1 lg:grid-cols-12 items-center px-8 md:px-16 gap-10 transition-all duration-700 ease-in-out ${
              activeSlideIdx === idx ? 'opacity-100 pointer-events-auto scale-100' : 'opacity-0 pointer-events-none scale-95'
            }`}
          >
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start gap-4 md:gap-6 z-10 text-left">
              <span className="bg-brand-primary/10 text-brand-primary px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase flex items-center gap-1.5">
                <Sparkles size={12} /> {slide.badge}
              </span>
              <h1 className="text-3xl md:text-5xl font-heading font-extrabold leading-tight text-text-main whitespace-pre-line">
                {slide.title}
              </h1>
              <p className="text-text-muted text-sm md:text-base leading-relaxed max-w-lg">
                {slide.desc}
              </p>
              <div className="flex gap-4 mt-2">
                <a href="/products" className="bg-brand-primary hover:bg-brand-primary-hover text-white px-6 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-md hover:shadow-[0_8px_24px_rgba(99,102,241,0.4)] text-sm cursor-pointer">
                  Shop Collection
                </a>
                <a href="/about" className="border border-border-card text-text-main hover:bg-border-card px-6 md:px-7 py-3 md:py-3.5 rounded-xl font-semibold transition-all duration-300 hover:-translate-y-1 hover:scale-105 active:scale-95 text-sm cursor-pointer">
                  Our Story
                </a>
              </div>
            </div>

            {/* Right Slide Image */}
            <div className="lg:col-span-5 hidden lg:block h-[350px] rounded-xl overflow-hidden border border-border-card/50 shadow-md">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}

        {/* Carousel Slide Indicators / Bullets */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
          {homeSlides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlideIdx(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-350 hover:scale-125 active:scale-90 cursor-pointer ${
                activeSlideIdx === idx ? 'bg-brand-primary w-6' : 'bg-text-muted/40 hover:bg-text-muted/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        {/* Carousel Arrow Controls */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 w-10 h-10 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white hover:bg-black/60 hover:scale-110 active:scale-90 transition opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
          aria-label="Previous slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 w-10 h-10 rounded-full bg-black/40 border border-white/10 flex items-center justify-center text-white hover:bg-black/60 hover:scale-110 active:scale-90 transition opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
          aria-label="Next slide"
        >
          <ChevronRight size={20} />
        </button>
      </section>

      {/* Featured Products */}
      <section className="flex flex-col gap-10">
        <div className="text-center">
          <h2 className="text-3xl font-heading font-bold text-text-main mb-2.5">Featured Products</h2>
          <p className="text-text-muted text-sm">Handpicked selections of our best-selling gear</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {featuredProducts.map((product, idx) => (
            <div key={product.id} className={`animate-slide-up stagger-${(idx % 3) + 1}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 pt-16 border-t border-border-card/50">
        <div className="bg-bg-card border border-border-card rounded-xl p-8 text-center transition-all duration-300 hover:border-brand-primary/20 animate-slide-up stagger-1">
          <div className="mx-auto w-12 h-12 bg-bg-base border border-border-card rounded-lg flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
            <img src={deliveryIcon} alt="Free Shipping" className="w-full h-full object-contain" />
          </div>
          <h3 className="text-lg font-bold text-text-main mb-2">Free Shipping</h3>
          <p className="text-text-muted text-sm leading-relaxed">
            On all orders over ₹999 with instant tracking.
          </p>
        </div>
        <div className="bg-bg-card border border-border-card rounded-xl p-8 text-center transition-all duration-300 hover:border-brand-primary/20 animate-slide-up stagger-2">
          <div className="mx-auto w-12 h-12 bg-bg-base border border-border-card rounded-lg flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
            <img src={shieldIcon} alt="3-Year Warranty" className="w-full h-full object-contain" />
          </div>
          <h3 className="text-lg font-bold text-text-main mb-2">3-Year Warranty</h3>
          <p className="text-text-muted text-sm leading-relaxed">
            Guaranteed durability and support on all items.
          </p>
        </div>
        <div className="bg-bg-card border border-border-card rounded-xl p-8 text-center transition-all duration-300 hover:border-brand-primary/20 animate-slide-up stagger-3">
          <div className="mx-auto w-12 h-12 bg-bg-base border border-border-card rounded-lg flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
            <img src={returnIcon} alt="Easy Returns" className="w-full h-full object-contain" />
          </div>
          <h3 className="text-lg font-bold text-text-main mb-2">Easy Returns</h3>
          <p className="text-text-muted text-sm leading-relaxed">
            30-day hassle-free return and exchange policy.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
