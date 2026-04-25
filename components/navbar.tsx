import React from "react";
import { LogoWithText } from "./logo";
import { PrimaryButton } from "./button";
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#" },
  { name: "Mission", href: "#" },
  { name: "Programs", href: "#" },
];

export const Navbar = () => {
  return (
    <div className="border-b border-neutral-200 px-4 py-2">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <LogoWithText />
        <ul className="flex items-center gap-6">
          {navLinks.map((link, index) => (
            <li key={index}>
              <Link
                href={link.href}
                className="text-heading/70 hover:text-heading font-hind font-medium tracking-wide transition-colors duration-200"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
        <button className="bg-primary text-heading hover:bg-primary-hover ring-primary-hover/20 scale-100 cursor-pointer rounded-lg px-4 py-2 font-bold tracking-wide ring-2 active:scale-98">
          Donate Now
        </button>
      </div>
    </div>
  );
};
