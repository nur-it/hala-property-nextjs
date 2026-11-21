import locationIcon from "../assets/home/location-icon.svg";
import logo from "../assets/home/logo-main.svg";
import emailICon from "../assets/home/mail-icon.svg";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { FaTiktok, FaXTwitter } from "react-icons/fa6";
import { HiOutlineCurrencyDollar } from "react-icons/hi";
import { TbWorld } from "react-icons/tb";

export const footerData = {
  companyInfo: {
    name: "",
    address: "",
    email: "",
    logo: null,
    locationIcon: null,
    emailIcon: null,
  },
  menu: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about-us" },
    { label: "Buy", href: "/buy" },
    { label: "Contact", href: "/contact-us" },
  ],
  resources: [
    { label: "Support", href: "#" },
    { label: "Newsletter", href: "#" },
    { label: "Terms & conditions", href: "#" },
    { label: "Privacy Policy", href: "#" },
  ],
  socialLinks: [
    { label: "Facebook", icon: FaFacebookSquare, href: "#" },
    { label: "X", icon: FaXTwitter, href: "#" },
    { label: "LinkedIn", icon: FaLinkedin, href: "#" },
    { label: "Tiktok", icon: FaTiktok, href: "#" },
  ],
  languageOptions: [
    { label: "English", icon: TbWorld },
    { label: "USD", icon: HiOutlineCurrencyDollar },
  ],
  copyright: "",
};
