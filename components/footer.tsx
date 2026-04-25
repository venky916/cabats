import React from "react";
import { LogoWithText } from "./logo";
import {
  MapPin,
  Phone,
  Mail,
  Heart,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

import {
  IconBrandMeta as Facebook,
  IconBrandTwitter as Twitter,
  IconBrandInstagram as Instagram,
  IconBrandLinkedin as Linkedin,
} from "@tabler/icons-react";
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "#" },
  { name: "About", href: "#" },
  { name: "Mission", href: "#" },
  { name: "Programs", href: "#" },
  { name: "Donate", href: "#donate" },
];

const offices = [
  {
    city: "Mangaluru",
    address:
      "Telecom Apt. Block 2, Door 5, 5th Cross Attavar, Mangaluru – 575001",
    phone: "+91-9880447390",
  },
  {
    city: "Bengaluru",
    address:
      "No 24, 2nd Cross, Papamma Layout, Near D Mart, Ramamurthy Nagar, Bengaluru – 560016",
    phone: "+91-9108732525",
  },
];

const socials = [
  { icon: Facebook, label: "Facebook", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
];

export const Footer = () => {
  return (
    <div className="border-t border-neutral-200 px-4 py-2">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-4 items-start justify-between gap-20">
          <div className="col-span-1 flex flex-col gap-4">
            <LogoWithText />
            <p className="text-sm">
              Child Assistance for Better Action Towards Security. Empowering
              children across Karnataka since 2014.
            </p>
            <p className="font-kannada text-sm font-medium text-orange-900">
              ಕ್ಯಾಬಟ್ಸ್ ಇಂಡಿಯಾ ಟ್ರಸ್ಟ್
            </p>
            <div className="inline-flex w-fit items-center gap-2 rounded-lg border border-orange-400/30 bg-orange-400/10 px-3 py-2">
              <span className="font-display text-sm font-extrabold text-orange-400">
                80G
              </span>
              <span className="text-heading/50 text-xs">
                Tax Benefit Eligible
              </span>
            </div>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 text-black/40 transition-all hover:border-orange-400/50 hover:text-orange-400"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
          <div className="col-span-1 flex flex-col gap-4">
            <h4 className="text-primary text-base font-medium">Quick Links</h4>
            <ul className="flex list-none flex-col gap-2">
              {quickLinks.map((item, index) => (
                <li key={index}>
                  <Link
                    href={item.href}
                    className="text-heading/50 hover:text-heading transition duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-1 flex flex-col gap-4">
            <h3 className="text-primary text-base font-medium">Contact</h3>
            <div className="space-y-5">
              {offices.map((o) => (
                <div key={o.city}>
                  <p className="font-display text-primary/80 mb-1.5 text-xs font-bold tracking-wider uppercase">
                    {o.city}
                  </p>
                  <div className="text-heading/80 flex items-start gap-2 text-sm">
                    <MapPin
                      size={13}
                      className="mt-0.5 shrink-0 text-orange-400/70"
                    />
                    <span className="leading-relaxed">{o.address}</span>
                  </div>
                  <a
                    href={`tel:${o.phone}`}
                    className="text-heading/70 mt-1.5 flex items-center gap-2 text-sm transition-colors hover:text-orange-400"
                  >
                    <Phone size={12} className="text-orange-400/70" />
                    {o.phone}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-1 flex flex-col">
            <h3 className="text-primary text-lg font-bold">Newsletter</h3>
            <div className="mt-2 flex items-center rounded-md border border-neutral-300 bg-white pr-1">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent px-3 py-2 text-sm outline-none placeholder:text-neutral-400"
              />
              <button className="bg-primary hover:bg-primary/90 flex items-center justify-center rounded-md p-2 text-white">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <p className="text-heading/80 text-sm font-normal mt-2 ">Get the latest news and special updates.</p>
          </div>
        </div>
        <div className="mt-4 flex items-start justify-between border-t border-neutral-200 pt-2">
          <div>
            <p className="text-xs">
              © 2025 CABATS India Trust. All rights reserved. |{" "}
              <span className="text-primary font-bold">80G</span> Registered
            </p>
          </div>
          <div>
            <p className="text-xs">
              Together, we can build a safer, brighter future.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
