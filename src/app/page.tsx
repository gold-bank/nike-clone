"use client";

import { useState } from 'react';
import { Header } from '@/components/Header';

export default function Home() {
  // Video rotation state
  const videos = [
    "https://videos.pexels.com/video-files/5319759/5319759-uhd_2560_1440_25fps.mp4",
    "/test-video.mp4"
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Handle video end - switch to next video
  const handleVideoEnd = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % videos.length);
  };

  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section with Rotating Video Background */}
      <section className="relative flex items-center justify-center min-h-screen overflow-hidden">
        {/* Background Video */}
        <video
          key={currentIndex}
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source
            src={videos[currentIndex]}
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40 z-[1]"></div>

        {/* Content */}
        <div className="relative z-10 text-center px-8 pt-20">
          <h1 className="text-white font-black text-7xl md:text-9xl leading-none tracking-tighter italic">
            RUN ANYWAY
          </h1>
          <p className="text-white/90 text-xl md:text-2xl mt-8 mb-12 max-w-2xl mx-auto">
            Whatever the weather, whatever the challenge, we run.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-black px-8 py-4 rounded-full font-medium text-lg hover:bg-[#e5e5e5] transition-all transform hover:scale-105">
              Shop Now
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-white hover:text-black transition-all transform hover:scale-105">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
