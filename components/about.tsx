import React from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { SubHeading } from "./subHeading";
import { Heart, BookOpen, Users, Lightbulb, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export const About = () => {
  return (
    <Container className="py-32">
      <div className="flex items-baseline-last justify-between">
        <Heading>
          <span className="text-primary">CABATS</span> India Trust
        </Heading>
        <SubHeading className="text-md max-w-xl font-normal">
          A Helping Hand, building a safer world where every child is protected
          and empowered.
        </SubHeading>
      </div>

      <div className="grid grid-cols-1 items-center md:grid-cols-2">
        <div className="max-w-lg">
          <SubHeading>
            Since 2014, CABATS INDIA has been on a heartfelt mission: to bring
            hope and opportunity to the lives of children who face daily
            hardship.
          </SubHeading>
          <SubHeading>
            We believe every child — regardless of religion, caste or gender —
            deserves a future that is safe, educated, and full of possibility.
          </SubHeading>
          <SubHeading>
            When you support CABATS INDIA, you&apos;re not just giving money —
            you&apos;re giving a child the tools to build their future.
          </SubHeading>
        </div>
        <div className="flex items-center justify-center py-20">
          <CardStack />
        </div>
      </div>

      <p className="text-md text-footer/80 mt-16 text-center tracking-widest">
        Together we can create a world where every vulnerable child is
        respected, protected, and empowered.
      </p>
    </Container>
  );
};

const CardStack = () => {
  const cards = [
    {
      icon: Heart,
      title: "Right to Survival",
      description:
        "Survival begins with the basics: healthcare, nutrition, and safety. We provide immediate medical intervention and nutritional support to ensure no child's growth is stunted by poverty. By securing their present, we build the foundation for their future.",
      //   color: "from-red-500 to-red-600",
      //   className: "z-50 top-18",
    },
    {
      icon: BookOpen,
      title: "Right to Education",
      description:
        "Survival begins with the basics: healthcare, nutrition, and safety. We provide immediate medical intervention and nutritional support to ensure no child's growth is stunted by poverty. By securing their present, we build the foundation for their future.",
      //   color: "from-blue-500 to-blue-600",
      //   className: "-top-1 z-40 bg-amber-800 ",
    },
    {
      icon: Users,
      title: "Right to Dignity",
      description:
        "Survival begins with the basics: healthcare, nutrition, and safety. We provide immediate medical intervention and nutritional support to ensure no child's growth is stunted by poverty. By securing their present, we build the foundation for their future.",
      //   color: "from-purple-500 to-purple-600",
      //   className: " z-30  bg-amber-700 ",
    },
    {
      icon: Lightbulb,
      title: "Right to Future",
      description:
        "Survival begins with the basics: healthcare, nutrition, and safety. We provide immediate medical intervention and nutritional support to ensure no child's growth is stunted by poverty. By securing their present, we build the foundation for their future.",
      //   color: "from-yellow-500 to-yellow-600",
      //   className: "bottom-1 ",
    },
  ];

  return (
    <div className="relative h-60 w-full max-w-lg">
      {cards.map((card, index) => (
        <div
          key={card.title}
          className="absolute top-10 flex w-full items-center justify-center p-6 transition-all duration-500 ease-in-out"
          style={{
            transformOrigin: "top center",
            transform: `translateY(-${index * 50}px) scale(${1 - index * 0.06})`,
            zIndex: cards.length - index,
            opacity: index > 2 ? 0 : 1,
            width: `${100 - index * 0.25}%`,
          }}
        >
          <Card {...card} />
        </div>
      ))}
    </div>
  );
};

interface CardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  color?: string;
  className?: string;
}

const Card = ({
  icon: Icon,
  title,
  description,
  color,
  className,
}: CardProps) => {
  return (
    <div
      className={cn(
        "flex h-56 w-full max-w-lg flex-col rounded-4xl bg-gradient-to-br from-orange-400 to-orange-900 p-6",
        className,
      )}
    >
      <div className="flex w-full items-center gap-4 border-b border-white/20 pb-2">
        <Icon className="mt-1 size-8 shrink-0 text-red-500" />
        <h6 className="font-baloo text-lg font-bold text-white">{title}</h6>
      </div>
      <div className="flex-1">
        <p className="text-sm leading-relaxed tracking-widest text-white">
          {description}
        </p>
      </div>
    </div>
  );
};
