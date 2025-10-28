"use client"

import Image from "next/image";
import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa"; // Make sure you have react-icons installed

function Contact() {
  const [showPurposeOptions, setShowPurposeOptions] = useState(false);
  const [purposeValue, setPurposeValue] = useState("");

  const handlePurposeClick = () => {
    setShowPurposeOptions(!showPurposeOptions);
  };

  const handleSelectPurpose = (value) => {
    setPurposeValue(value);
    setShowPurposeOptions(false);
  };

  return (
    <div className="relative bg-black overflow-hidden">
      {/* Background Light Image Behind Everything */}
      <div className="absolute inset-0 z-0 mt-8 pointer-events-none">
        <Image
          src="/light.png"
          alt="light background"
          fill
          className="h-full w-full -ml-10 opacity-100"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-screen w-full">
        {/* Header Text */}
        <div className="flex font-poppins text-center flex-col">
          <p className="text-white font-bold font-inter text-2xl pt-14">
            CONTACT <span className="text-green-500">US</span>
          </p>
          <p className="text-[#9D9D9D] text-sm">
            i have wooidjidhoic oidhco o bu oiai ii
          </p>
        </div>

        {/* Boxes Section */}
        <div className="pt-24 flex gap-24 justify-center">
          {/* Left Image Box */}
          <div className="h-[350px] w-[30%]">
            <Image
              src="/Frame.png"
              alt="Frame"
              height={1000}
              width={1000}
              className="object-cover"
            />
          </div>

          {/* Form Box */}
          <div className="h-[350px] w-[300px] backdrop-blur-md relative">
            {/* Optional: Soft glow behind for extra depth */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-white/5 to-white/0 pointer-events-none rounded-md" />

            <div className="relative z-10 h-full w-full flex justify-center items-center">
              <div className="h-[320px] w-[250px] p-4 space-y-10">
                <form className="space-y-10">
                  <input
                    type="text"
                    name="fullName"
                    required
                    placeholder="Full Name"
                    className="w-full text-sm bg-transparent border-b border-[#9D9D9D] text-[#9D9D9D] placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="E - mail"
                    className="w-full text-sm bg-transparent border-b border-[#9D9D9D] text-[#9D9D9D] placeholder-gray-400 focus:outline-none focus:border-blue-400"
                  />

                  {/* Custom Dropdown with Icon */}
                  <div className="relative">
                    {showPurposeOptions && (
                      <div className="absolute bottom-full mb-2 w-full bg-black text-[#9D9D9D] border border-[#9D9D9D] rounded-sm shadow-lg z-20">
                        <div
                          onClick={() => handleSelectPurpose("Need Support")}
                          className="px-4 py-2 hover:bg-gray-800 rounded-sm cursor-pointer text-sm"
                        >
                          Need Support
                        </div>
                        <div
                          onClick={() => handleSelectPurpose("Give Feedback")}
                          className="px-4 py-2 hover:bg-gray-800 rounded-sm cursor-pointer text-sm"
                        >
                          Give Feedback
                        </div>
                        <div
                          onClick={() => handleSelectPurpose("Business Inquiry")}
                          className="px-4 py-2 hover:bg-gray-800 rounded-sm cursor-pointer text-sm"
                        >
                          Business Inquiry
                        </div>
                      </div>
                    )}
                    <div
                      className="flex items-center justify-between w-full text-sm bg-transparent border-b border-[#9D9D9D] text-[#9D9D9D] placeholder-gray-400 cursor-pointer focus:outline-none"
                      onClick={handlePurposeClick}
                    >
                      <input
                        type="text"
                        name="purpose"
                        required
                        placeholder="Purpose"
                        value={purposeValue}
                        readOnly
                        className="bg-transparent w-full outline-none cursor-pointer"
                      />
                      <FaChevronDown
                        className={`ml-2 transition-transform duration-300 ${
                          showPurposeOptions ? "rotate-180" : "rotate-0"
                        }`}
                      />
                    </div>
                  </div>

                  <textarea
                    name="message"
                    rows={1}
                    required
                    placeholder="Input message"
                    className="w-full bg-transparent border-b text-sm border-[#9D9D9D] text-[#9D9D9D] placeholder-gray-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="w-full bg-[#ddd9d9] text-black py-2 text-sm rounded-md hover:bg-gray-300 transition"
                  >
                    Submit
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Contact;
