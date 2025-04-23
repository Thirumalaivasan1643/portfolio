"use client";

import Link from "next/link";
import React, { useState, useEffect } from "react";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const testimonials = [
  {
    name: "Actor Soori",
    lines: [
      "Lorem ipsum dolor sit amet, consectetur adip elit.",
      "Posuere dolor massa, pellentesque aliquam nisi facilisis sed.",
    ],
    social: {
      facebook: "https://facebook.com/actorsoori",
      instagram: "https://instagram.com/actorsoori",
      twitter: "https://twitter.com/actorsoori",
    },
  },
  {
    name: "Actress Revathi",
    lines: [
      "Praesent ullamcorper dui vitae augue vehicula,",
      "in facilisis orci scelerisque.",
    ],
    social: {
      facebook: "https://facebook.com/actressrevathi",
      instagram: "https://instagram.com/actressrevathi",
      twitter: "https://twitter.com/actressrevathi",
    },
  },
  {
    name: "Director Bala",
    lines: [
      "Integer sit amet magna ac purus fringilla viverra.",
      "Suspendisse potenti.",
    ],
    social: {
      facebook: "https://facebook.com/directorbala",
      instagram: "https://instagram.com/directorbala",
      twitter: "https://twitter.com/directorbala",
    },
  },
  {
    name: "Producer K. E. Gnanavel Raja",
    lines: [
      "Nam euismod nisi at neque efficitur,",
      "in suscipit sapien sagittis.",
    ],
    social: {
      facebook: "https://facebook.com/gnanavelraja",
      instagram: "https://instagram.com/gnanavelraja",
      twitter: "https://twitter.com/gnanavelraja",
    },
  },
  {
    name: "Music Director A. R. Rahman",
    lines: [
      "Curabitur vitae ligula et mauris vestibulum tempor.",
      "Phasellus non turpis sit amet justo venenatis.",
    ],
    social: {
      facebook: "https://facebook.com/arrahman",
      instagram: "https://instagram.com/arrahman",
      twitter: "https://twitter.com/arrahman",
    },
  },
  {
    name: "Front end Developed by Thirumalai", // 🔧 fixed here
    lines: [
      "Curabitur vitae ligula et mauris vestibulum tempor.",
      "Phasellus non turpis sit amet justo venenatis.",
    ],
    social: {
      facebook: "https://facebook.com/thirumalai",
      instagram: "https://instagram.com/thirumalai",
      twitter: "https://twitter.com/thirumalai",
    },
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((i) => (i + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const { name, lines, social } = testimonials[currentIndex];

  return (
    <div className="h-full w-full bg-black text-white font-Raleway">
      <div className="pt-10 text-center">
        <p className="text-green-500 font-bold font-inter text-2xl">Testimonial</p>
        <p className="text-[#9D9D9D] text-sm font-Raleway">Developed By Thirumalai</p>
      </div>

      <div className="flex justify-center pt-10">
        <div className="h-[250px] w-[1150px] shadow-[0_0_50px_rgba(157,157,157,0.3)]">
          <div className="bg-black text-white py-8 px-6 text-center h-full flex flex-col justify-between">
            <h2 className="text-2xl font-poppins font-semibold">{name}</h2>

            <div>
              {lines.map((line, idx) => (
                <p key={idx} className="text-sm font-inter text-[#9CA3AF]">
                  {line}
                </p>
              ))}
            </div>

            <hr className="border-t border-gray-600 w-3/4 mx-auto mt-5" />

            <div className="flex justify-center space-x-6 mt-5">
              <Link href={social.facebook} target="_blank" className="bg-green-500 text-black p-2 rounded-full">
                <FaFacebookF />
              </Link>
              <Link href={social.instagram} target="_blank" className="bg-green-500 text-black p-2 rounded-full">
                <FaInstagram />
              </Link>
              <Link href={social.twitter} target="_blank" className="bg-green-500 text-black p-2 rounded-full">
                <FaTwitter />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-2 mt-10">
        {testimonials.map((_, idx) => (
          <span
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentIndex === idx ? "w-5 bg-white" : "w-2 bg-gray-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
