"use client";

import { navItems } from "@/data/navItems";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import aiIcon from "../../../assets/home/aiIcon.svg";
import closeIcon from "../../../assets/home/closeIcon.svg";
import heartMenu from "../../../assets/home/heart-sm-menu.svg";
import menubar from "../../../assets/home/menubar.svg";
import signInIcon from "../../../assets/home/signInIcon.svg";
import aiSp from "../../../assets/home/sparkles-ai.svg";
import whatsApp from "../../../assets/home/whatsApp.svg";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAiContext } from "@/contexts/AiContext";
import { useRouter } from "next/navigation";
import { TbCurrencyDirham } from "react-icons/tb";

const NavSmall = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { isAiOpen, setIsAiOpen } = useAiContext();

  const handleAiClick = () => {
    setIsAiOpen(!isAiOpen);
    router.push("/buy");
  };

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="lg:hidden">
      <div className="fixed top-0 left-0 right-0 z-[50] bg-darkBlue w-full h-[60px] flex items-center border-b border-black/[8%]">
        <div className="w-full container_fluid">
          <nav className="w-full flex items-center justify-end">
            <div className="flex items-center gap-4">
              <button onClick={handleAiClick} aria-label="Find property with AI">
                <Image src={aiIcon} alt="" />
              </button>
              <button onClick={toggleMenu} aria-label="Open menu">
                <Image src={menubar} alt="" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      {isMenuOpen && <div onClick={toggleMenu} className="fixed inset-0 top-[60px] bg-black opacity-50 z-40" />}

      <div className={`fixed top-[60px] right-0 z-50 h-full w-[70%] bg-white shadow-lg transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex flex-col min-h-[calc(100vh-210px)]">
          <div id="top-side" className="px-4 pt-4 pb-5 flex items-center justify-between">
            <h4 className="text-darkBlue font-bold">Welcome</h4>
            <button onClick={toggleMenu} aria-label="Close menu">
              <Image src={closeIcon} alt="" />
            </button>
          </div>

          <div className="px-4">
            <Link onClick={toggleMenu} href="/auth" className="w-full h-[38px] bg-primary rounded-lg flex items-center justify-center gap-2">
              <Image src={signInIcon} alt="" />
              <h4 className="font-semibold text-white">Sign in</h4>
            </Link>
          </div>

          <div id="middle-side" className="h-[250px] flex-grow overflow-y-auto px-4 pb-5">
            <div className="w-full h-[1px] bg-grey300 my-4" />
            <ul className="space-y-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link onClick={toggleMenu} href={item.path} className="font-semibold text-grey600">{item.label}</Link>
                </li>
              ))}
            </ul>
            <div className="w-full h-[1px] bg-grey300 my-4" />
            <Link onClick={toggleMenu} href="#" className="py-2 flex items-center gap-4">
              <Image src={heartMenu} alt="" />
              <h4 className="font-semibold text-grey600">Favorites</h4>
            </Link>
            <div className="w-full h-[1px] bg-grey300 my-4" />
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center justify-between w-full font-semibold text-grey600">
              <span>More</span>
              {isOpen ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {isOpen && (
              <div className="mt-4 px-4">
                <ul className="space-y-3">
                  <li><Link onClick={toggleMenu} href="/about-us" className="font-semibold text-grey600">About Us</Link></li>
                  <li><Link onClick={toggleMenu} href="/blog" className="font-semibold text-grey600">Blog</Link></li>
                  <li><Link onClick={toggleMenu} href="/contact-us" className="font-semibold text-grey600">Contact</Link></li>
                </ul>
              </div>
            )}
          </div>

          <div id="bottom-side" className="px-4 py-5 flex flex-col gap-2">
            <Link onClick={toggleMenu} href="#" className="w-full h-[38px] border border-[#03A841] bg-transparent rounded-lg flex items-center justify-center gap-2 font-semibold text-[#03A841]">
              <Image src={whatsApp} alt="" /> WhatsApp
            </Link>
            <button onClick={handleAiClick} className="w-full h-[38px] nav-ai-button-box rounded-lg border border-white/[30%] flex items-center justify-center gap-2">
              <Image src={aiSp} alt="" />
              <h4 className="font-semibold text-white">Find Property with AI</h4>
            </button>
          </div>

          <div className="px-4 flex justify-center gap-4 lg:gap-8 mt-6">
            <div className="language flex flex-col items-center w-full">
              <div className="h-[30px] flex items-center justify-center px-4 py-2 rounded-md border w-full text-grey600">
                <Select defaultValue="english">
                  <SelectTrigger icon={true} className="w-full text-sm p-0 h-auto border-0 bg-transparent ring-0 focus:ring-0 outline-none shadow-none rounded-none text-grey600 flex items-center">
                    <FiChevronDown className="text-base" />
                    <SelectValue placeholder="Selected Language" />
                  </SelectTrigger>
                  <SelectContent className="text-xs">
                    <SelectItem value="arabic">Arabic</SelectItem>
                    <SelectItem value="english">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="currency flex flex-col items-center w-full">
              <div className="h-[30px] flex items-center justify-center px-2 lg:px-4 py-2 rounded-md border w-full text-grey600">
                <Select defaultValue="usa">
                  <SelectTrigger icon={true} className="w-full lg:min-w-[140px] text-sm p-0 h-auto border-0 bg-transparent ring-0 focus:ring-0 outline-none shadow-none rounded-none text-grey600">
                    <SelectValue placeholder="Select Currency" />
                    <FiChevronDown className="text-base" />
                  </SelectTrigger>
                  <SelectContent className="text-xs">
                    <SelectItem value="uae"><div className="flex gap-2"><TbCurrencyDirham /> UAE</div></SelectItem>
                    <SelectItem value="usa"><div className="flex gap-2">USA</div></SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavSmall;
