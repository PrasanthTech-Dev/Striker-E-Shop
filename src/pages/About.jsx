import React from 'react';
import qualityIcon from '../assets/Quality.png';
import ecoIcon from '../assets/Global Eco.png';
import businessIcon from '../assets/Business.png';
import aboutImg from '../assets/About img.avif';

const About = () => {
  return (
    <div className="flex flex-col gap-16 transition-colors duration-300 animate-slide-up">
      <header className="text-center max-w-xl mx-auto">
        <h1 className="text-3xl font-heading font-extrabold text-text-main mb-3">About Striker</h1>
        <p className="text-text-muted text-base leading-relaxed">
          Reliable audio and wearable technology, engineered for everyday life and built to last.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        <div className="flex flex-col gap-5">
          <h2 className="text-2xl font-bold text-text-main">Our Story</h2>
          <p className="text-text-muted text-sm leading-relaxed">
            Striker was founded to close a gap in the consumer audio market: reliable, well-engineered sound and wearable technology at accessible prices. What began as a small repair and assembly operation has grown into a full product line spanning headsets, earbuds, smartwatches, speakers, and charging accessories. Our engineering team prioritizes durability testing under real-world conditions, ensuring every product performs beyond standard laboratory benchmarks.
          </p>
          <p className="text-text-muted text-sm leading-relaxed">
            Over five years, Striker has built a customer base of more than 1.2 million users across 60-plus cities, backed by consistently strong product ratings. Today, the company continues to focus on combining premium build quality with transparent, fair pricing across its entire catalog.
          </p>
        </div>
        <div className="border border-border-card rounded-xl overflow-hidden shadow-lg aspect-[16/10]">
          <img 
            src={aboutImg} 
            alt="About Striker" 
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-bold text-text-main mb-10">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-bg-card border border-border-card rounded-xl px-8 py-10 transition-all duration-350 hover:border-brand-primary/20 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.12)] animate-slide-up stagger-1">
            <div className="mx-auto w-12 h-12 rounded-lg bg-bg-base border border-border-card flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
              <img src={qualityIcon} alt="Uncompromising Quality" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-lg font-bold text-text-main mb-3">Uncompromising Quality</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              Every piece of gear is tested to withstand millions of cycles and hours of continuous use.
            </p>
          </div>
          <div className="bg-bg-card border border-border-card rounded-xl px-8 py-10 transition-all duration-350 hover:border-brand-primary/20 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.12)] animate-slide-up stagger-2">
            <div className="mx-auto w-12 h-12 rounded-lg bg-bg-base border border-border-card flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
              <img src={ecoIcon} alt="Eco-Conscious" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-lg font-bold text-text-main mb-3">Eco-Conscious</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              We source raw, recyclable materials and use eco-friendly premium packaging for a better tomorrow.
            </p>
          </div>
          <div className="bg-bg-card border border-border-card rounded-xl px-8 py-10 transition-all duration-350 hover:border-brand-primary/20 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.12)] animate-slide-up stagger-3">
            <div className="mx-auto w-12 h-12 rounded-lg bg-bg-base border border-border-card flex items-center justify-center mb-5 shadow-sm overflow-hidden p-2">
              <img src={businessIcon} alt="Modern Innovation" className="w-full h-full object-contain" />
            </div>
            <h3 className="text-lg font-bold text-text-main mb-3">Modern Innovation</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              We stay ahead of the curve by integrating the latest acoustic and sensory technologies.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
