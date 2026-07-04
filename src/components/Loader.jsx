import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="w-12 h-12 relative">
        <div className="w-full h-full rounded-full bg-brand-primary opacity-60 absolute top-0 left-0 animate-ping"></div>
        <div className="w-full h-full rounded-full bg-brand-primary opacity-60 absolute top-0 left-0 animate-pulse"></div>
      </div>
      <p className="text-text-muted font-medium text-sm">Loading Striker Gear...</p>
    </div>
  );
};

export default Loader;
