'use client';

import Image from "next/image";
import Link from "next/link";
import hero from "@/public/HeroImg.png";
import LandingNavbar from "@/components/landing/LandingNavbar";
import Line from "@/components/landing/Line";
import { useEffect, useState } from "react";
import { X } from "lucide-react";

export default function PromoLanding() {
  const [isMobile, setIsMobile] = useState(false);
  const [showPopup, setShowPopup] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {isMobile && showPopup && (
        <div className="fixed bottom-4 left-4 right-4 bg-yellow-300 text-black text-center p-4 rounded-md shadow-lg z-50 flex items-center justify-between">
          <span className="text-sm md:text-base">
            We noticed you are in mobile view. We are currently working on it so some pages may appear broken. Visit us on a desktop for the best experience!
          </span>
          <button
            onClick={() => setShowPopup(false)}
            className="ml-4 p-1 rounded-full bg-black text-white hover:bg-gray-800 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
      )}
      {/* Hero Section */}
      <div className="w-full h-screen relative flex flex-col px-4 py-12 md:p-12">
        <Image src={hero} alt="Hero" fill className="object-cover z-0" priority />
        <LandingNavbar />
        <div className="flex justify-end h-80 mt-8 items-start z-20">
          <Line />
        </div>

        <div className="mt-auto max-w-[1150px] z-20">
          <div className="flex flex-col md:flex-row gap-2 md:gap-4">
            <div className="flex md:w-1/2 w-full gap-4">
              <Line direction="horizontal" />
              <h2 className="font-semibold text-sm md:text-2xl text-white text-nowrap">
                UTD's Premier Student Organization Portal
              </h2>
            </div>
            <div className="flex md:w-1/2 w-full gap-4">
              <Line direction="horizontal" />
            </div>
          </div>

          <h1 className="text-5xl md:text-8xl font-gilroy-semibold text-[rgba(34,210,255,0.9)]">
            Coming Soon
          </h1>

          <p className="mt-6 text-white/90 max-w-2xl">
            A new way to find and manage your student organizations at UTD.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
          </div>
        </div>
      </div>

    </>
  );
}
