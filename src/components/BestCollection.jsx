'use client';

import React, { useState, useEffect, useRef } from "react";
import media from "@/assets/products/i1.png";
import media2 from "@/assets/products/i2.png";
import media3 from "@/assets/products/i3.png";
import media4 from "@/assets/products/i4.png";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { GoArrowRight } from "react-icons/go";

const galleryItems = [
  {
    image: media,
    caption: "Upholstered Guestroom Furniture",
    date: "Custom-built | 2024",
    link: "/products/upholstered-furniture",
  },
  {
    image: media2,
    caption: "Signature Lighting Collection",
    date: "Irvine Exclusive | 2024",
    link: "/products/lighting",
  },
  {
    image: media3,
    caption: "Lounge & Lobby Seating",
    date: "Turnkey Series | 2024",
    link: "/products/lounge-seating",
  },
  {
    image: media4,
    caption: "Modular Case Goods",
    date: "Value Engineered | 2024",
    link: "/products/case-goods",
  },
];

export default function EventGalleryCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const containerRef = useRef(null);
  const router = useRouter();

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % galleryItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle click to next card
  const handleClick = () => {
    setActiveIndex((prev) => (prev + 1) % galleryItems.length);
  };

  // Handle mouse movement for cursor
  const handleMouseMove = (e) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const getStyle = (index) => {
    if (index === activeIndex) return "z-20 scale-100 opacity-100";
    if (
      index === (activeIndex + 1) % galleryItems.length ||
      index === (activeIndex - 1 + galleryItems.length) % galleryItems.length
    ) {
      return "z-10 scale-95 opacity-70";
    }
    return "hidden md:block opacity-0 scale-90";
  };

  const getPosition = (index) => {
    if (index === activeIndex) return "left-1/2 -translate-x-1/2";
    if (index === (activeIndex + 1) % galleryItems.length)
      return "left-2/3 -translate-x-1/2";
    if (index === (activeIndex - 1 + galleryItems.length) % galleryItems.length)
      return "left-1/3 -translate-x-1/2";
    return "left-1/2 -translate-x-1/2";
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      className="relative bg-[#F5F5F5] py-12 overflow-hidden cursor-none select-none"
    >
      {/* Custom Cursor */}
   <div
  className="absolute z-50 transition-transform duration-75 linear    rounded-full bg-[#ffa137] p-2 mix-blend-differe nce pointer-events-none transition-none"
  style={{
    top: cursorPos.y - 12,
    left: cursorPos.x - 12,
  }}
>

  <GoArrowRight className="text-8xl text-white" />
  </div>



      <div className="w-full max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <p className="uppercase text-sm text-gray-500 mb-2">Featured</p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-black mb-4 leading-tight">
          Signature <br className="hidden md:block" />
          FF&E Showcase
        </h2>
        <p className="text-gray-600 text-sm md:text-base max-w-xl mx-auto mb-10">
          Explore our premium range of turnkey furniture and fixtures—
          crafted for aesthetics, performance, and hospitality-grade durability.
        </p>

        {/* Carousel */}
        <div className="relative h-[430px] md:h-[460px]">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className={`absolute top-0 transition-all duration-500 transform ${getPosition(
                index
              )} ${getStyle(index)} w-full sm:w-auto`}
            >
              <div className="w-[90vw] sm:w-96 md:w-[600px] overflow-hidden rounded-xl shadow-2xl bg-white hover:shadow-blue-200 transition-shadow mx-auto">
                <Image
                  src={item.image}
                  alt={item.caption}
                  className="w-full h-80 object-cover"
                />
                <div className="p-4 text-left">
                  <h3 className="text-lg font-semibold text-[#002C52]">
                    {item.caption}
                  </h3>
                  <p className="text-sm text-gray-500">{item.date}</p>
                  {/* <button
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent carousel click
                      router.push(item.link);
                    }}
                    className="mt-4 inline-block bg-[#FF9D31] hover:bg-[#e8891d] text-white text-sm px-5 py-2 rounded-full font-semibold transition-all duration-200"
                  >
                    View Product
                  </button> */}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {galleryItems.map((_, i) => (
            <span
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === activeIndex ? "bg-orange-600 scale-110" : "bg-blue-300"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
