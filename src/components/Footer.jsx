import React from 'react';
import { Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-bg-card border-t border-border-card pt-14 mt-20 transition-colors duration-300">
      <div className="max-w-6xl w-full mx-auto px-6 pb-10 grid grid-cols-1 md:grid-cols-5 gap-10">
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-2 font-heading font-bold text-lg text-text-main">
            <Sparkles size={22} className="text-brand-primary" />
            <span>Striker E-Shop</span>
          </div>
          <p className="text-text-muted text-sm leading-relaxed max-w-[320px]">
            Premium audio and high-performance gaming peripherals crafted for pros.
          </p>
          <div className="flex gap-3 mt-2">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Github"
              className="text-text-muted hover:text-text-main w-9 h-9 rounded-full border border-border-card flex items-center justify-center transition-all duration-300 hover:bg-border-card"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Twitter"
              className="text-text-muted hover:text-text-main w-9 h-9 rounded-full border border-border-card flex items-center justify-center transition-all duration-300 hover:bg-border-card"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              aria-label="Instagram"
              className="text-text-muted hover:text-text-main w-9 h-9 rounded-full border border-border-card flex items-center justify-center transition-all duration-300 hover:bg-border-card"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-text-main text-sm font-semibold uppercase tracking-wider">Shop</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="/products" className="text-text-muted hover:text-brand-primary text-sm transition-colors">All Products</a></li>
            <li><a href="/products" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Audio Gear</a></li>
            <li><a href="/products" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Gaming Peripherals</a></li>
            <li><a href="/products" className="text-text-muted hover:text-brand-primary text-sm transition-colors">New Arrivals</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-text-main text-sm font-semibold uppercase tracking-wider">Company</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="/about" className="text-text-muted hover:text-brand-primary text-sm transition-colors">About Us</a></li>
            <li><a href="/about" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Careers</a></li>
            <li><a href="/contact" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Contact</a></li>
            <li><a href="/about" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Sustainability</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="text-text-main text-sm font-semibold uppercase tracking-wider">Support</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="/contact" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Help Center</a></li>
            <li><a href="/contact" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Returns & Refunds</a></li>
            <li><a href="/contact" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Shipping Policy</a></li>
            <li><a href="/contact" className="text-text-muted hover:text-brand-primary text-sm transition-colors">Warranty</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-card py-6">
        <div className="max-w-6xl w-full mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-text-muted text-xs">
          <p>&copy; {new Date().getFullYear()} Striker Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-text-main transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-text-main transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
