"use client";

import NavLinks from "./NavLinks";
import AuthButtons from "./AuthButtons";
import UserMenu from "./UserMenu";
import Image from "next/image"; 
interface NavbarProps {
  isAuthenticated: boolean;
}

export default function Navbar({ isAuthenticated }: NavbarProps) {
  return (
    <nav className="w-full border-b border-gray-100 bg-white/80 backdrop-blur-md shadow-sm z-50 sticky top-0 transition-all">
      <div className="mx-auto max-w-[1440px] px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 font-bold text-xl tracking-tight text-gray-900 cursor-pointer hover:opacity-80 transition-opacity">
          <Image src="/general/logo.png" alt="Logo" width={70} height={70} className="w-8 h-8 object-contain" priority />
          <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">Profedeal</span>
        </div>

        {/* Links */}
        <NavLinks />

        {/* Right side */}
        <div className="hidden md:flex items-center">
          {isAuthenticated ? <UserMenu /> : <AuthButtons />}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
