'use client';

import { useRef } from 'react';
import Image from 'next/image';
import logo from '@/assets/logo.png';

export default function BrandIntro() {
  const sectionRef = useRef();

  return (
    <section
      ref={sectionRef}
      className="md:py-24 pb-10 md:pb-0 bg-[#002C52] text-white flex items-center justify-center"
    >
      <div className="max-w-7xl w-full px-6 grid md:grid-cols-2 items-center gap-12">
        
        {/* Left: Logo + Brand Name */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <Image
            src={logo}
            alt="Irvine Hospitality Logo"
            width={400}
            height={120}
            className="mb-4"
            priority
          />
          <h3 className="text-3xl mt-4 font-semibold tracking-wide uppercase ">
            Irvine Hospitality Group
          </h3>
        </div>

        {/* Right: Brand Messaging */}
        <div className="space-y-6 text-center md:text-left">
          <h2
            className="text-4xl md:text-5xl font-light leading-tight"
            style={{ fontFamily: 'Ethereal' }}
          >
            Innovating<br />
            hospitality design,<br />
            procurement &<br />
            manufacturing
          </h2>
          <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-xl">
            A trusted FF&E partner for 150+ hotel owners — delivering over 400 projects
            globally with unmatched design and manufacturing capabilities.
          </p>
        </div>
      </div>
    </section>
  );
}
