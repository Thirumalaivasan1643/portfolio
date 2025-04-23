"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div>
      {/* Desktop Only Navbar - visible on lg and xl, hidden on 2xl */}
      <div className="hidden lg:block xl:block 2xl:hidden">
        <div
          className={`fixed z-50 w-full h-[60px] px-10 flex items-center text-sm transition-all duration-300 ${
            scrolled
              ? " bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-sm bg-opacity-20  text-white"
              : "bg-clip-padding backdrop-filter backdrop-blur-sm text-white"
          }`}
        >
          {/* Left: Logo */}
          <div className="flex-shrink-0">
            <Image
              src="/art.png"
              width={50}
              height={50}
              alt="art image"
              className="h-[50px] w-[50px]"
            />
          </div>

          {/* Center: Links */}
          <div className="flex-1 flex justify-center">
            <div className="flex gap-8">
              <Link href="/" className="transition hover:scale-105 duration-100">Home</Link>
              <Link href="/about" className="transition hover:scale-105 duration-100">About</Link>
              <Link href="/project" className="transition hover:scale-105 duration-100">Projects</Link>
              <Link href="/services" className="transition hover:scale-105 duration-100">Services</Link>
            </div>
          </div>

          {/* Right: Contact Button */}
          <div className="flex-shrink-0">
            <button className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-black transition">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
