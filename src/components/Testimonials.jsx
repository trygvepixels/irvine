'use client';

import { useEffect, useState, useRef } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import { GoArrowUpRight } from "react-icons/go";

import Image from 'next/image';

const testimonials = [
  {
    name: 'Saurabh Dutta',
    title: 'CEO, Green Revolution Co.',
    message:
      'Working with Irvine felt effortless. They guided us through the process and delivered an app that exceeded expectations.',
    image: '/avatar1.png',
  },
  {
    name: 'Arvind Chauhan',
    title: 'VP of Product, Zapay',
    message:
      'Irvine’s integrated approach boosted our sales through a user-friendly website and app. We’re thrilled!',
    image: '/avatar2.png',
  },
  {
    name: 'Lisa Williams',
    title: 'VP, Sustainable Goods Co.',
    message:
      'From website revamp to SEO magic, Irvine transformed our online presence. A+!',
    image: '/avatar3.png',
  },
  {
    name: 'Jonathan Reed',
    title: 'CTO, BuildBetter',
    message:
      'Seamless execution and top-tier support. Truly a team of professionals!',
    image: '/avatar4.png',
  },
  {
    name: 'Emily Stone',
    title: 'Marketing Head, VividCorp',
    message:
      'Their design system and execution helped us launch fast and look premium. Highly recommended!',
    image: '/avatar5.png',
  },
];

// Custom hook to detect mobile screen size
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return isMobile;
}

export default function TestimonialSlider() {
  const [offset, setOffset] = useState(0);
  const containerRef = useRef(null);

  const isMobile = useIsMobile();

  useEffect(() => {
    const interval = setInterval(() => {
      setOffset((prevOffset) => {
        const next = prevOffset + 1;
        return next >= testimonials.length ? 0 : next;
      });
    }, 3000); // Slide every 1 sec

    return () => clearInterval(interval);
  }, []);

  const getTransform = () => {
    const cardWidth = 100 / testimonials.length;
    return `translateX(-${offset * cardWidth}%)`;
  };

  return (
    <section className="md:py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div className='flex gap-4'>
                <GoArrowUpRight className='text-6xl' />
            

           <div> <p className="text-sm flex text-[#FF9D31] uppercase tracking-wider">
              Client Success Stories:
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#002C52]">
              How We Helped Businesses Thrive
            </h2></div>
          </div>
          {/* <button className="hidden sm:inline-block px-5 py-2 text-sm font-medium bg-[#FF9D31] text-white rounded-full hover:bg-[#e7891d] transition">
            View all →
          </button> */}
        </div>

        {/* Sliding Container */}
        <div className="overflow-hid den relative">
          <div
            ref={containerRef}
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              width: `${(testimonials.length * 100) / (isMobile ? 1 : 3)}%`,
              transform: getTransform(),
            }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="gap-2 flex w-full"
              >
                <div className="bg-[#002C52] flex mx-2 hover:scale-105 transition-all duration-300 ease-in-out md:w-full w-80 text-white rounded-2xl p-6 shadow-lg h-full flex flex-col justify-between">
                  <FaQuoteLeft className="text-[#FF9D31] text-3xl mb-4" />
                  <p className="text-base font-light mb-6">{t.message}</p>
                  <div className="flex items-center gap-4 mt-auto">
                    {/* <Image
                      src={t.image}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    /> */}
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-gray-300">{t.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
