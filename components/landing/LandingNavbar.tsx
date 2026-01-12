"use client";
import logo from "@/public/logos/orgportal-white.svg";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="w-full top-5 z-20 text-white justify-between font-gilroy-semibold">
      <div className="flex justify-between items-center h-16">
        {/* Left: Logo + Brand */}
        <div className="flex items-center gap-1">
          <Image
            src={logo}
            color="white"
            alt="Logo"
            width={50}
            height={50}
            className="mr-6"
          />
          <span className="text-2xl font-semibold hidden md:block">
            Org Portal
          </span>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
