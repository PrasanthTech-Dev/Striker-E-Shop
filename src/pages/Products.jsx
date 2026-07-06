import React, { useState, useEffect } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { CardSkeleton } from '../components/SkeletonLoader';
import { useToast } from '../context/ToastContext';

const Products = () => {
  const { addToast } = useToast();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(false);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  // Trigger loading state on filter change to mimic fetch
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [selectedCategory, sortBy]);

  // Filtering and sorting logic
  const filteredProducts = products
    .filter(product => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.featured ? 1 : -1; // Default featured sort
    });

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    addToast(`Filtered by category: ${category}`, 'info');
  };

  const handleSortChange = (e) => {
    const val = e.target.value;
    setSortBy(val);
    addToast(`Sorting updated`, 'info');
  };

  return (
    <div className="flex flex-col gap-10 animate-slide-up">
      <div className="text-center">
        <h1 className="text-3xl font-heading font-bold text-text-main mb-2">Explore Striker Gear</h1>
        <p className="text-text-muted text-sm max-w-md mx-auto">Enhance your setup with our premium acoustics and gaming peripherals.</p>
      </div>

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6 p-4 bg-bg-card border border-border-card rounded-xl shadow-sm">
        {/* Search */}
        <div className="w-full md:max-w-xs">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm focus:outline-none focus:border-brand-primary transition-colors"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 flex-wrap">
          {categories.map(category => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full border text-xs font-semibold transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ${
                selectedCategory === category 
                  ? 'bg-brand-primary border-brand-primary text-white shadow-md hover:shadow-[0_4px_12px_rgba(99,102,241,0.25)]' 
                  : 'border-border-card text-text-muted hover:text-text-main hover:bg-border-card hover:border-brand-primary/20'
              }`}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Sorting */}
        <div className="w-full md:w-auto md:min-w-[180px]">
          <select 
            value={sortBy} 
            onChange={handleSortChange} 
            className="w-full px-4 py-2.5 bg-bg-base border border-border-card text-text-main rounded-lg text-sm cursor-pointer outline-none focus:border-brand-primary"
          >
            <option value="featured">Sort by: Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Average Rating</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[...Array(6)].map((_, i) => (
            <CardSkeleton key={i} />
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <div key={product.id} className={`animate-slide-up stagger-${(idx % 6) + 1}`}>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h3 className="text-lg font-bold text-text-main mb-2">No products found</h3>
          <p className="text-text-muted text-sm">Try matching another keyword or resetting filters.</p>
        </div>
      )}
    </div>
  );
};

export default Products;
