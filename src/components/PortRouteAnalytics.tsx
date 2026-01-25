'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Port } from '@/data/logistics';



interface PortRouteAnalyticsProps {
  ports: Port[];
  totalCapacity: number;
  images: string[];
}

export default function PortRouteAnalytics({ ports, totalCapacity, images }: PortRouteAnalyticsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-100 flex flex-col h-full">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Port & Route Analytics</h2>
      <p className="text-base text-slate-600 mb-6">
        Visualize foreign supply, Indian crude terminals, connected pipelines, and refinery demand in a single dynamic dashboard.
      </p>
      <div className="grid gap-6 md:grid-cols-2 mb-6">
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-wide text-slate-500 font-medium">Ports Tracked</p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{ports.length}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="text-sm uppercase tracking-wide text-slate-500 font-medium">Total Capacity</p>
          <p className="text-3xl font-bold text-blue-700 mt-2">{totalCapacity.toFixed(1)} MTPA</p>
        </div>
      </div>
      <div className="flex-grow mt-auto flex flex-col">
        {images.length > 0 ? (
          <>
            <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-slate-200 group">
              <div
                className="absolute top-0 left-0 h-full w-full flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentIndex * 100}%)` }}
              >
                {images.map((src, index) => (
                  <div key={index} className="relative h-full w-full flex-shrink-0">
                    <Image src={src} alt={`HPCL Logistics Image ${index + 1}`} fill className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center space-x-2 mt-4">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'w-4 bg-blue-600' : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="relative h-64 w-full flex items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <p className="text-slate-500">No images found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
