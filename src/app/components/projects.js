import Image from "next/image";
import Link from "next/link";
import React from "react";

function Projects() {
  return (
    <div>
      <div className="relative h-screen w-full bg-black">
        {/* Light Effect Overlay */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          <Image
            src="/light.png"
            alt="light effect"
            height={1000}
            width={1000}
            className="  h-full w-full -ml-10  opacity-100  "
          />
        </div>

        {/* Content */}
        {/* Heading */}
        <div className="relative z-20">
          <div className="flex   text-center flex-col">
            <p className="text-white font-bold font-inter text-2xl   pt-10">
              MY <span className="text-green-500">PROJECTS</span>
            </p>
            <p className="text-[#9D9D9D] text-sm font-Raleway">
              Developed By Thirumalai ......
            </p>
          </div>
        </div>

        {/* boxes */}
        <div className="relative z-20">
          <div className="flex justify-between px-10 py-10">
            {/* box-1 */}
            <div className="border border-[#9D9D9D]   h-[350px] w-[250px] rounded-md">
              <div className="flex flex-col gap-10 justify-center items-center">
                <div className="h-[120px] mt-5 w-[180px]">
                  <Image
                    src="/Group 1321314633.png"
                    className="object-cover"
                    height={1000}
                    width={1000}
                    alt="dummy image"
                  />
                </div>
                <div className="w-[80%] h-px bg-[#9D9D9D] mt-5" />
                <div className="text-center px-4 text-sm">
                  <h3 className="font-semibold mb-1 text-white font-inter">
                    Cinema Art Director
                  </h3>
                  <p className="text-[#9D9D9D] font-poppins">
                    A strong foundation in language and learning that shaped my
                    creative thinking.
                  </p>
                </div>
              </div>
              <div>
                <Link
                  href=""
                  className="text-[#9D9D9D] hover:bg-slate-100 hover:text-black font-poppins border border-[#9D9D9D] h-10 w-[250px] mt-20 rounded-md items-center flex justify-center"
                >
                  Know More
                </Link>
              </div>
            </div>

            {/* box-2 */}
            <div className="border border-[#9D9D9D] h-[350px] w-[250px] rounded-md">
              <div className="flex flex-col gap-10 justify-center items-center">
                <div className="h-[120px] mt-5 w-[180px]">
                  <Image
                    src="/DJ girl-bro 1.png"
                    className="h-[150px] w-[200px]"
                    height={1000}
                    width={1000}
                    alt="dummy image"
                  />
                </div>
                <div className="w-[80%] h-px bg-[#9D9D9D] mt-5" />
                <div className="text-center px-4 text-sm">
                  <h3 className="font-semibold mb-1 text-white font-inter">
                    Interior Designer
                  </h3>
                  <p className="text-[#9D9D9D] font-poppins">
                    A strong foundation in language and learning that shaped my
                    creative thinking.
                  </p>
                </div>
              </div>
              <div>
                <Link
                  href=""
                  className="text-[#9D9D9D] font-poppins hover:bg-slate-100 hover:text-black border border-[#9D9D9D] h-10 w-[250px] mt-20 rounded-md items-center flex justify-center"
                >
                  Know More
                </Link>
              </div>
            </div>

            {/* box-3 */}
            <div className="border border-[#9D9D9D] h-[350px] w-[250px] rounded-md">
              <div className="flex flex-col gap-10 justify-center items-center">
                <div className="h-[120px] mt-5 w-[180px]">
                  <Image
                    src="/Interior design-pana 1.png"
                    className="object-cover mt-5"
                    height={1000}
                    width={1000}
                    alt="dummy image"
                  />
                </div>
                <div className="w-[80%] h-px bg-[#9D9D9D] mt-5" />
                <div className="text-center px-4 text-sm">
                  <h3 className="font-semibold mb-1 text-white font-inter">
                    Interior Designer
                  </h3>
                  <p className="text-[#9D9D9D] font-poppins">
                    A strong foundation in language and learning that shaped my
                    creative thinking.
                  </p>
                </div>
              </div>
              <div>
                <Link
                  href=""
                  className="text-[#9D9D9D] font-poppins hover:bg-slate-100 hover:text-black border border-[#9D9D9D] h-10 w-[250px] mt-20 rounded-md items-center flex justify-center"
                >
                  Know More
                </Link>
              </div>
            </div>

            {/* box-4 */}
            <div className="border border-[#9D9D9D] h-[350px] w-[250px] rounded-md">
              <div className="flex flex-col gap-10 justify-center items-center">
                <div className="h-[120px] mt-5 w-[180px]">
                  <Image
                    src="/Group 1321314633.png"
                    className="object-cover"
                    height={1000}
                    width={1000}
                    alt="dummy image"
                  />
                </div>
                <div className="w-[80%] h-px bg-[#9D9D9D] mt-5" />
                <div className="text-center px-4 text-sm">
                  <h3 className="font-semibold mb-1 text-white font-inter">
                    Event manager
                  </h3>
                  <p className="text-[#9D9D9D] font-poppins">
                    A strong foundation in language and learning that shaped my
                    creative thinking.
                  </p>
                </div>
              </div>
              <div>
                <Link
                  href=""
                  className="text-[#9D9D9D] font-poppins hover:bg-slate-100 transition hover:text-black border border-[#9D9D9D] h-10 w-[250px] mt-20 rounded-md items-center flex justify-center"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
