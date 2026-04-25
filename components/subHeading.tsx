import { cn } from "@/lib/utils";
import React from "react";

export const SubHeading = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div className={cn("text-body my-6 text-lg leading-relaxed", className)}>
      {children}
    </div>
  );
};
