"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FiChevronRight } from "react-icons/fi";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import XIcon from "@mui/icons-material/X";
import FacebookIcon from "@mui/icons-material/Facebook";

function Hero() {
  return (
    <div className="relative h-screen w-full bg-black overflow-hidden font-inter">
      {/* Light Image as Soft Foreground Glow */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Image
          src="/light.png"
          alt="light overlay"
          fill
          className="h-[100px] w-[200px] -ml-12 opacity-100 "  
        />
      </div>

      {/* laptop only */}
      <div className="hidden md:hidden xl:block lg:block 2xl:hidden relative z-10">
        <div className="h-screen w-full">
          <div className="flex justify-between pt-28 h-full px-14 pb-16">
            {/* Left Box */}
            <div className="h-[400px] w-[350px]">
              <div className="flex-col flex gap-24">
                <div>
                  <p className="font-medium text-2xl text-[#868686]">
                    Raribe<span className="text-green-500">dinez</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#868686]">ART Director</span>
                    <div className="h-px mt-2 bg-[#868686] w-[60%]" />
                  </div>
                </div>
                <div className="h-[100px] w-[50px] flex">
                  <div className="grid grid-cols-3 gap-1 gap-x-3">
                    {Array.from({ length: 18 }).map((_, index) => (
                      <div key={index} className="w-1 h-1 bg-gray-500 rounded-full" />
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Link href="#" className="text-[#868686] flex text-sm items-center gap-2">
                    View Profile
                    <span className="w-3 h-3 rounded-full border border-white flex items-center justify-center">
                      <FiChevronRight size={15} />
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Middle Box */}
        <div>
  <Image
    src="/director.png"
    width={400}  // Set width to 400px
    height={400} // Set height to 400px
    className="h-[400px] w-[800px] ml-20"  // Tailwind class to apply 400px size
    alt="director image"
  />
</div>


            {/* Right Box */}
            <div className="h-[400px] w-[300px]">
              <div className="h-full flex flex-col gap-6 items-center text-white">
                <div className="w-px h-16 bg-gray-400 ml-[100%]" />
                <div className="flex flex-col items-center ml-[100%] gap-6">
                  <span className="text-xs tracking-widest rotate-90">Explore</span>
                  <div className="w-4 h-4 rounded-full border border-white" />
                  <span className="text-xs tracking-widest rotate-90">More!</span>
                </div>
                <div className="w-px h-16 bg-gray-400 ml-[100%]" />
              </div>

              <div className="text-white h-20 text-sm -mt-20 ml-44 w-44">
                <p>Follow :</p>
                <div className="border border-white mt-2 p-1 px-3 w-32 flex gap-2 rounded-md border-b-black">
                  <Link href="https://www.instagram.com" target="_blank">
                    <InstagramIcon fontSize="small" />
                  </Link>
                  <Link href="https://www.whatsapp.com" target="_blank">
                    <WhatsAppIcon fontSize="small" />
                  </Link>
                  <Link href="https://www.twitter.com" target="_blank">
                    <XIcon fontSize="small" />
                  </Link>
                  <Link href="https://www.facebook.com" target="_blank">
                    <FacebookIcon fontSize="small" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div> 
    </div>
  );
}

export default Hero;
