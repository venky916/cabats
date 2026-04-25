import Image from "next/image";
import React from "react";

const Logo = () => {
  return (
    <Image
      src="/images/logo.jpg"
      alt="Cabats Logo"
      width={50}
      height={50}
      className="rounded-full bg-transparent"
    />
  );
};

export const LogoWithText = () => {
  return (
    <div className="flex items-center gap-2">
      <Logo />
      <p className="text-heading/85 leading-tight font-bold tracking-wide">
        CABATS INDIA TRUST <br />
        <span className="font-baloo text-body text-xs font-normal tracking-tighter">
          A HELPING HAND
        </span>
      </p>
    </div>
  );
};
