import React from "react";
import { Container } from "./container";
import { Award, MapPin, Heart, FileCheck, LucideIcon } from "lucide-react";

export const ImpactStats = () => {
  const stats = [
    {
      icon: Award,
      title: "Years of Service",
      subTitle: "Since 2014",
      value: 10,
      more: true,
    },
    {
      icon: MapPin,
      title: "Cities Served",
      subTitle: "Mangaluru & Bengaluru",
      value: 2,
    },
    {
      icon: Heart,
      title: "Children Impacted",
      subTitle: "Growing every year",
      value: 1000,
      more: true,
    },
    {
      icon: FileCheck,
      title: "Tax Benefit",
      subTitle: "Under Sec. 80G",
      value: "80G",
    },
  ];

  return (
    <Container>
      <div className="border-primary rounded-lg border-2 bg-neutral-800/90 p-2">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`flex flex-col items-center justify-center gap-3 p-1 ${
                index < stats.length - 1
                  ? "border-primary/40 border-r-2 md:border-b-0"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <stat.icon className="text-primary h-8 w-8" />
                <h3 className="text-primary text-3xl font-semibold tracking-tighter">
                  {stat.value}
                  {stat.more && <span className="font-normal">+</span>}
                </h3>
              </div>

              <p className="text-center text-sm font-bold text-white">
                {stat.title}
              </p>
              <p className="text-center text-xs text-neutral-500">
                {stat.subTitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};
