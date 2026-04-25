import { cn } from "@/lib/utils";
import React from "react";

export const Heading = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <h1 className={cn("my-5 text-7xl font-bold tracking-tighter font-baloo", className)}>
      {children}
    </h1>
  );
};
