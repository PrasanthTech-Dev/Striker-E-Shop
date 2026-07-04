import React from 'react';

export const CardSkeleton = () => {
  return (
    <div className="bg-bg-card border border-border-card rounded-xl overflow-hidden p-5 flex flex-col gap-4 animate-pulse">
      {/* Image Block */}
      <div className="aspect-square bg-white/[0.04] rounded-lg"></div>
      
      {/* Text Lines */}
      <div className="h-4 bg-white/[0.04] rounded w-1/4"></div>
      <div className="h-5 bg-white/[0.04] rounded w-3/4"></div>
      <div className="flex gap-2 items-center">
        <div className="h-3 bg-white/[0.04] rounded w-1/5"></div>
        <div className="h-3 bg-white/[0.04] rounded w-1/6"></div>
      </div>
      
      <div className="flex justify-between items-center mt-2">
        <div className="h-6 bg-white/[0.04] rounded w-1/3"></div>
      </div>
    </div>
  );
};

export const DetailsSkeleton = () => {
  return (
    <div className="max-w-[1000px] mx-auto py-5 animate-pulse">
      {/* Back button skeleton */}
      <div className="h-5 bg-white/[0.04] rounded w-16 mb-8"></div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
        {/* Left: Product Image Skeleton */}
        <div className="bg-bg-card border border-border-card rounded-xl aspect-square"></div>

        {/* Right: Info Section Skeleton */}
        <div className="flex flex-col gap-5">
          <div className="h-4 bg-white/[0.04] rounded w-20"></div>
          <div className="h-9 bg-white/[0.04] rounded w-3/4"></div>
          <div className="h-4 bg-white/[0.04] rounded w-1/2"></div>
          <div className="h-8 bg-white/[0.04] rounded w-1/4"></div>
          
          <div className="flex flex-col gap-2 mt-4">
            <div className="h-3 bg-white/[0.04] rounded w-full"></div>
            <div className="h-3 bg-white/[0.04] rounded w-full"></div>
            <div className="h-3 bg-white/[0.04] rounded w-2/3"></div>
          </div>

          <div className="flex gap-4 items-center w-full mt-6 pb-8 border-b border-border-card">
            <div className="h-11 bg-white/[0.04] rounded w-24"></div>
            <div className="h-11 bg-white/[0.04] rounded flex-grow"></div>
            <div className="h-11 bg-white/[0.04] rounded w-11"></div>
          </div>

          <div className="flex flex-col gap-4 mt-4 w-full">
            <div className="h-10 bg-white/[0.04] rounded w-full"></div>
            <div className="h-10 bg-white/[0.04] rounded w-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CardSkeleton;
