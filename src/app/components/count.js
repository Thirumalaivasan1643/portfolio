"use client";

import React from "react";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import Image from "next/image";

function Count() {
  const { ref, inView } = useInView({ triggerOnce: true });

  return (
    <div>
      {/* Laptop */}
      <div className="hidden md:hidden xl:block lg:block 2xl:hidden ">
        <div
          ref={ref}
          className="relative h-[200px] w-full overflow-hidden border border-black"
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/camera.png"
              alt="Camera Background"
              fill
              className="object-cover"
            />
          </div>

          {/* Overlay Layer - Centered */}
          <div className="absolute inset-0 z-10 flex items-center justify-center">
            <div className="bg-gradient-to-r from-black/90 via-zinc-900/90 to-black/90 text-white px-8  py-6   rounded-lg">
              <div className="flex flex-row  items-center justify-between gap-60 w-full">
                <div className="flex gap-10">
                  <p className="h-12 -ml-8 rounded-full w-1 bg-white"></p>

                  {/* Left Text */}
                  <div className="text-center font-Raleway ">
                    <h2 className="text-sm  ">
                      What makes us different
                      <br />
                      from others
                    </h2>
                  </div>
                </div>
                {/* Stats */}
                <div className="flex flex-wrap justify-center  font-Raleway  font-medium gap-20 text-center">
                  <div>
                    <h3 className="text-2xl  ">
                      {inView && <CountUp end={5000} duration={5} />}+
                    </h3>
                    <p className="text-sm text-gray-300">
                      Assistant in
                      <br />
                      movies
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl ">
                      {inView && <CountUp end={20} duration={5} />}+
                    </h3>
                    <p className="text-sm text-gray-300">
                      Music
                      <br />
                      video songs
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl  ">
                      {inView && <CountUp end={100} duration={5} />}+
                    </h3>
                    <p className="text-sm text-gray-300">
                      Memorable
                      <br />
                      Events & concerts
                    </p>
                  </div>
                  <div>
                    <h3 className="text-2xl  ">
                      {inView && <CountUp end={30} duration={5} />}+
                    </h3>
                    <p className="text-sm text-gray-300">
                      Movies
                      <br />
                      as Hero
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Count;
