import Image from "next/image";
import Link from "next/link";
import React from "react";

function Who() {
  return (
    <div>
      <div className="h-screen w-full    bg-black">
        <div>
          <div className="flex    text-center flex-col">
            <p className="text-white font-inter font-bold text-2xl pt-10 ">
              WHO <span className="text-green-500 ">AM I</span>
            </p>
            <p className="text-[#9D9D9D] text-sm font-Raleway">
              What makes us difference from others
            </p>
          </div>
        </div>
        {/* Image */}
        <section className="flex justify-center  ">
          <div className="flex  gap-10  ">
            {/* Left Side: Light + Circle Image */}
            <div className="relative h-[450px] w-[500px]   flex items-center justify-center overflow-hidden">
              {/* Rotated Light Image */}
              <Image
                src="/light.png"
                height={1000}
                width={1000}
                alt="light image"
                className="h-[450px] w-[500px] object-cover rotate-180 opacity-100 absolute top-0 left-0 z-0"
              />

              {/* Dashed Circle */}
              <div className="relative right-5">
                <div className="flex h-full w-full items-center justify-center">
                  <Image
                    src="/dir 2.png"
                    height={1000}
                    width={1000}
                    alt="dummy image"
                    className="h-[300px] w-[300px]"
                  />
                </div>
              </div>
            </div>

            {/* Right Side: Content Box */}
            <div className="   pt-28 font-poppins h-[300px] w-[400px]">
              <div className="flex flex-col gap-2">
                <p className="text-base text-white  font-poppins font-medium">
                  It All Started with Learning
                </p>
                <p className="text-xs text-[#9D9D9D]  font-poppins    font-medium">
                  B.A. English (2012) & B.Ed (2014)A strong foundation in
                  language and learning that shaped my creative thinking.
                </p>
                <p className="text-base text-white font-poppins  font-medium">
                  Design Led Me to Film
                </p>
                <p className="text-xs text-[#9D9D9D]  font-poppins   font-medium">
                  Interior design and event management since 2015Worked as
                  Assistant Art Director in 12+ Tamil films from 2019 to 2022.{" "}
                </p>
              </div>
              <p className="text-base text-white mt-2   font-poppins font-medium">
                Now I Create, Direct, and Inspire
              </p>
              <p className="text-sm text-[#9D9D9D] mt-2  font-poppins  font-medium">
                I Music video direction and full-scale event production since
                2023 Handling weddings, college fests, concerts, political and
                celebrity events across Tamil Nadu.
              </p>

              <div className="flex gap-6 mt-10">
                <Link
                  href="/about"
                  className="px-8 p-1  font-poppins  text-sm bg-white text-black font-medium rounded-md hover:bg-gray-200 transition"
                >
                  Know More
                </Link>
                <Link
                  href="/projects"
                  className="px-6  p-1  font-poppins text-sm border border-[#9D9D9D] text-white font-medium rounded-md hover:bg-white hover:text-black transition"
                >
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Who;
