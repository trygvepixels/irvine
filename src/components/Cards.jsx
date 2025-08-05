"use client"
import React, { useEffect, useRef, useState } from "react";


// Import images from the assets folder
import IMG_7641 from "../assets/home-images/i1.png";
import IMG_7664 from "../assets/home-images/i2.png";
import IMG_7733 from "../assets/home-images/i3.png";
import IMG_7766 from "../assets/home-images/i4.png";
import IMG_7784 from "../assets/home-images/i5.png";
import IMG_7816 from "../assets/home-images/i6.png";
import IMG_7826 from "../assets/home-images/i7.png";
import IMG_7859 from "../assets/home-images/i8.png";
import IMG_7931 from "../assets/home-images/i9.png";

import Image from 'next/image';

 
const images = [
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
  IMG_7641,
  IMG_7664,
  IMG_7931,
  IMG_7733,
  IMG_7766,
  IMG_7784,
  IMG_7816,
  IMG_7826,
  IMG_7859,
    
];

const HorizontalAutoScroll = () => {
  const scrollContainerRef = useRef(null);
  const [scrollSpeed, setScrollSpeed] = useState(10); // Start fast

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;

    if (scrollContainer) {
      const intervalTime = 30; // Interval in milliseconds

      const scrollInterval = setInterval(() => {
        if (
          scrollContainer.scrollLeft + scrollContainer.offsetWidth >=
          scrollContainer.scrollWidth
        ) {
          // Reset scroll to the beginning
          scrollContainer.scrollLeft = 0;
        } else {
          // Scroll to the right
          scrollContainer.scrollLeft += scrollSpeed;
        }
      }, intervalTime);

      // Gradually decrease the scroll speed
      const slowDownTimeout = setTimeout(() => {
        const slowDownInterval = setInterval(() => {
          setScrollSpeed((prevSpeed) => Math.max(prevSpeed - 1, 2)); // Minimum speed of 2
        }, 100); // Decrease speed every 500ms

        // Stop slowing down after reaching the minimum speed
        setTimeout(() => {
          clearInterval(slowDownInterval);
        }, 10000); // Slow down for 5 seconds
      }, 2000); // Start slowing down after 2 seconds

      // Cleanup intervals and timeouts on component unmount
      return () => {
        clearInterval(scrollInterval);
        clearTimeout(slowDownTimeout);
      };
    }
  }, [scrollSpeed]);

  return (
    <div className="relative  ">
     
      {/* Panoramic Effect */}
      <div className="relative ">
        {/* Panoramic gradient on the left */}
        <div className="absolute z-10 left-0 top-0 h-full w-48 bg-gradient-to-r from-white via-[#ffffff8b] to-[#ffffff00] pointer-events-none"></div>

        {/* Panoramic gradient on the right */}
        <div className="absolute z-10 right-0 top-0 h-full w-48 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>

        {/* Horizontal Scroll Container */}
        <div
          ref={scrollContainerRef}
          className="relative flex  h-full space-x- 6 overflow-hidden scroll-hidden"
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[500px] md:h-96 h-80 bg-white round ed-lg shadow-lg overflow-hidden transition-transform duration-500 ease-in-out"
            >
              <Image
                src={image}
                alt={`Image ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HorizontalAutoScroll;