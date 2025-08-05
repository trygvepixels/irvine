'use client';

import {
  FaRegFileAlt,
  FaCode,
  FaClipboardCheck,
  FaBed,
  FaMobileAlt,
  FaCogs,
  FaTruck,
  FaUserCog,
} from 'react-icons/fa';

const steps = [
  {
    title: 'Proposal Development',
    description: 'We craft a tailored proposal based on your unique project goals.',
    icon: <FaRegFileAlt />,
  },
  {
    title: 'Design Specification',
    description: 'Defining detailed specs to match your design vision.',
    icon: <FaCode />,
  },
  {
    title: 'Approval Process',
    description: 'Submit designs and prototypes for final client approval.',
    icon: <FaClipboardCheck />,
  },
  {
    title: 'Prototype Development',
    description: 'Fabricate and refine prototypes for validation.',
    icon: <FaBed />,
  },
  {
    title: 'Material Procurement',
    description: 'We source premium materials globally.',
    icon: <FaMobileAlt />,
  },
  {
    title: 'Production & QC',
    description: 'State-of-the-art production followed by quality inspection.',
    icon: <FaCogs />,
  },
  {
    title: 'Shipping & Delivery',
    description: 'Timely and secure logistics across the globe.',
    icon: <FaTruck />,
  },
  {
    title: 'Post-Delivery Support',
    description: 'Continued support and client care.',
    icon: <FaUserCog />,
  },
];

export default function ProcessTimeline() {
  return (
    <section className="bg-[#f9f9f9] md:py-28 py-16 text-[#002C52] font-sans">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight leading-snug mb-4">
            Our Process
          </h2>
          <p className="text-gray-500 text-base md:text-lg max-w-xl mx-auto">
            A modern, transparent approach to FF&E delivery — from concept to completion.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-y-20 gap-x-10 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center group transition-all duration-300 hover:scale-105"
            >
              {/* Icon + Number */}
              <div className="relative mb-6">
                <div className="w-16 h-16 rounded-full bg-[#FFA137] flex items-center justify-center text-white text-xl shadow-md">
                  {step.icon}
                </div>
                {/* <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-[#FF9D31] text-white text-sm font-bold w-6 h-6 flex items-center justify-center rounded-full shadow">
                  {idx + 1}
                </span> */}
              </div>

              {/* Content */}
              <h4 className="text-lg font-semibold mb-2">{step.title}</h4>
              <p className="text-sm text-gray-500 max-w-xs">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
