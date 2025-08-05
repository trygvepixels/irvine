"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/assets/logo.png";
import { FiX } from "react-icons/fi";
import { BiMenuAltLeft } from "react-icons/bi";
import Link from "next/link";
import { FaOpencart } from "react-icons/fa6";
import { useCartStore } from "@/lib/cartStore";

export default function Navbar() {
  const [menu, setMenu] = useState([]);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items } = useCartStore();

  useEffect(() => {
    fetch("/menu.json")
      .then((res) => res.json())
      .then(setMenu);
  }, []);

  return (
    <header className="w-full fixed top-0 left-0 z-50 bg-gradient-to-b from-black/90 to-transparent backdrop-blur-sm">
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image src={logo} alt="Logo" width={50} height={40} priority />
          <span className="text-white text-xl font-semibold">
            Irvine Hospitality
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white text-sm font-medium">
          {menu.map((item, index) => (
            <li
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative"
            >
              <Link
                href={item.href || "#"}
                className="hover:text-[#FF9D31] transition-colors"
              >
                {item.label}
              </Link>

              {/* Dropdown */}
              {hoveredIndex === index && item.sublinks?.length > 0 && (
                <ul className="absolute top-full left-0 mt-2 bg-white text-[#002C52] shadow-lg rounded-md overflow-hidden w-48 z-40">
                  {item.sublinks.map((sublink, i) => (
                    <li key={i}>
                      <Link
                        href={sublink.href}
                        className="block px-4 py-2 hover:bg-[#FF9D31] hover:text-white transition-colors"
                      >
                        {sublink.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Cart */}

        {/* Contact Button */}
        <div className="hidden md:flex items-center   justify-center  ">
          <Link href="/cart">
            <button className="relative cursor-pointer text-white px-5 py-2 rounded-full text-2xl  font-medium transition-all">
              <FaOpencart />
              {items.length > 0 && (
                <span className="absolute top-0 right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {items.length}
                </span>
              )}
            </button>
          </Link>
          <Link href="/contact">
            <button className="bg-[#FF9D31] cursor-pointer hover:bg-[#e8891d] text-white px-5 py-2 rounded-full text-sm font-medium transition-all">
              Contact
            </button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? (
              <FiX className="text-white text-2xl" />
            ) : (
              <BiMenuAltLeft className="text-white text-2xl" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-black/90 text-white px-6 py-6">
          <ul className="flex flex-col gap-4 text-base font-medium">
            {menu.map((item, index) => (
              <li key={index}>
                <Link href={item.href || "#"} onClick={() => setMobileOpen(false)}>{item.label}</Link>
                {item.sublinks?.length > 0 && (
                  <ul className="ml-4 mt-1 text-sm text-gray-300 space-y-1">
                    {item.sublinks.map((sublink, i) => (
                      <li key={i}>
                        <Link href={sublink.href} onClick={() => setMobileOpen(false)}>{sublink.name}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="mt-4">
              <Link href="/contact" onClick={() => setMobileOpen(false)}>
                <button className="w-full bg-[#FF9D31] py-2 rounded-full text-sm font-semibold">
                  Contact
                </button>
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
