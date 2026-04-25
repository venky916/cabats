import React from "react";

export const PrimaryButton = ({children}: {children: React.ReactNode}) => {
  return (
    <button className="bg-primary text-heading hover:bg-primary-hover ring-primary-hover/20 scale-100 cursor-pointer rounded-tr-lg rounded-b-lg px-6 py-4 font-bold tracking-wide ring-2 active:scale-98">
      {children}
    </button>
  );
};

export const SecondaryButton = ({children}: {children: React.ReactNode}) => {
  return (
    <button className="text-heading hover:bg-primary/10 ring-heading scale-100 cursor-pointer rounded-tr-lg rounded-b-lg bg-white px-6 py-4 font-bold tracking-wide ring-2 active:scale-98">
      {children}
    </button>
  );
};
