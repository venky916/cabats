import { cn } from "@/lib/utils";
import React from "react";

export const HighLight = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "bg-primary/20 text-primary border-primary/20 w-fit rounded-full border px-4 py-1 text-sm font-semibold",
        className,
      )}
    >
      {children}
    </p>
  );
};
