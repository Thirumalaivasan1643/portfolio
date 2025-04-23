import Image from "next/image";
import React from "react";
import { HiLocationMarker, HiMail, HiPhone } from "react-icons/hi";
import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

function Footer() {
  return (
    <div>
      <div className="h-[200px]  w-full   ">
        <div className="flex justify-between font-poppins bg-black px-10 py-20  ">
          {/* box1 */}
          <div className="  h-[100px] w-[200px]   ">
            <div>
              <div className=" items-center flex flex-col ">
                <Image
                  className="h-[120px] w-[120px] "
                  src="/qr image.png"
                  height={1000}
                  width={1000}
                  alt="qr Image"
                />
                <p className="text-[#CFD3D7] font-poppins text-center text-sm  mt-5">
                  Scan to Stay in you contact at a single click
                </p>
              </div>
            </div>
          </div>
          {/* box2 */}
          <div className="  h-[100px] w-[300px] ">
            <div>
              <div>
                <div className="flex flex-col px-10 ml-10   ">
                  <p className=" text-white     text-sm font-bold font-inter ">Company Name</p>
                  <p className="text-[#CFD3D7] pt-6 text-sm">
                    OurStudio is a digital agency UI / UX Design and Website
                    Development located in Tamilnadu.
                  </p>
                  <p className="text-[#CFD3D7] text-sm pt-3 ">Copyright Zenth Tech</p>
                </div>
              </div> 
            </div>
          </div>
          {/* box3 */}
          <div className="  h-[100px] w-[300px] ">
            <div className="h-full w-full  ">
              <div className="flex justify-between px-10   flex-wrap">
                {/* ...box1 and box2 (not shown here to keep it short)... */}

                {/* Box 3: Contact Info with Icons */}
                <div className="h-[200px] w-[300px]  ">
                  <h3 className=" mb-6 text-white   font-bold text-sm font-inter">Get in Touch</h3>

                  <div className="flex items-start mb-4 text-[#CFD3D7] ">
                    <HiLocationMarker className="text-xl font-poppins  mr-2 mt-1" />
                    <p className="text-sm ">
                      Valasaravakkam, Chennai
                      <br />
                      Tamilnadu - India
                    </p>
                  </div>

                  <div className="flex items-center mb-4">
                    <HiMail className="text-xl text-[#CFD3D7]  mr-2" />
                    <a
                      href="mailto:manager.ralibedinez.art"
                      className="text-sm   text-[#CFD3D7] hover:underline"
                    >  
                      manager.ralibedinez.art
                    </a>
                  </div>

                  <div className="flex items-center mt-5">
                    <HiPhone className=" text-[#CFD3D7] text-xl mr-2" />
                    <p className="text-sm text-[#CFD3D7] ">+91 99 7676 9876</p>
                  </div>
                </div>

                {/* ...box4 (same as before)... */}
              </div>
            </div>
          </div>
          {/* box4 */}
    
            <div className="h-[150px] w-[200px]  text-white">
              {/* Social Icons */}
              <div className="flex space-x-5 text-xl pt-[1px] mb-6">
                <FaInstagram className="hover:text-gray-400 cursor-pointer" />
                <FaFacebookF className="hover:text-gray-400 cursor-pointer" />
                <FaXTwitter className="hover:text-gray-400 cursor-pointer" />
                <FaWhatsapp className="hover:text-gray-400 cursor-pointer" />
              </div>

              {/* Description */}
              <p className="text-sm text-[#CFD3D7]  leading-relaxed">
                Lorem ipsum dolor sit amet,
                <br />
                consec tetur adipiscing elit,
                <br />
                sed do eiusmod.
              </p>
            </div>
         
        </div>
      </div>
    </div>
  );
}

export default Footer;
