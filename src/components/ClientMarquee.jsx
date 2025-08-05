"use client";

import React from "react";
import img1 from "../assets/clients/c9.png";
import img2 from "../assets/clients/c1.png";
import img3 from "../assets/clients/c2.png";
import img4 from "../assets/clients/c3.png";
import img5 from "../assets/clients/c4.png";
import img6 from "../assets/clients/c5.png";
import img7 from "../assets/clients/c6.png";
import img8 from "../assets/clients/c7.png";
import img9 from "../assets/clients/c8.png";
import img10 from "../assets/clients/c10.png";
import img11 from "../assets/clients/c11.png";
import img12 from "../assets/clients/c12.png";
import Image from "next/image";

const ClientMarquee = () => {
  const logos = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9, img10, img11, img12, img1, img2, img3, img4, img5, img6, img7, img8, img9];

  return (
    <div className="  bg-[002C52] my-16">
      <div className="  overflow-hidden max-w-7xl py-8 mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold text-gray-900 mb-4">
            Trusted by Global Hospitality Brands
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Irvine Hospitality Group has successfully delivered over 400+
            projects worldwide, trusted by 150+ hotel owners for turnkey FF&E
            solutions, design, and manufacturing.
          </p>
        </div>

        {/* Marquee Row 2 (reverse direction) */}
        <div className="overflow-hidden whitespace-nowrap mb-6">
          <div className="inline-block animate-marquee-reverse ">
            {[...logos, ...logos].map((logo, index) => (
              <Image
              
                key={`top-${index}`}
                src={logo}
                alt="client"
                className=" w-30  transition duration-300 mx-4 sm:mx-6 inline-block"
              />
            ))}
          </div>
        </div>

        {/* Inline CSS for animation */}
        <style>{`
  @keyframes marquee {
    0% { transform: translateX(0%); }
    100% { transform: translateX(-50%); }
  }
  @keyframes marquee-reverse {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0%); }
  }
  
  .animate-marquee-reverse {
    animation: marquee-reverse 100s linear infinite;
  }
`}</style>
      </div>
    </div>
  );
};

export default ClientMarquee;
