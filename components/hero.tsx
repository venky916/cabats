import React from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { SubHeading } from "./subHeading";
import { HighLight } from "./highlight";
import { PrimaryButton, SecondaryButton } from "./button";

export const Hero = () => {
  return (
    <Container className="py-10">
      <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-2">
        <div>
          <HighLight>Est. 2014 · Mangaluru & Bengaluru, Karnataka</HighLight>
          <Heading>
            Every Child Deserves a{" "}
            <span className="text-primary">Brighter</span> Future
          </Heading>
          <SubHeading className="border-primary border-l-2 pl-4">
            <span className="text-heading mb-1 block text-lg font-bold tracking-widest uppercase">
              CA<span className="text-primary text-xl font-bold">B</span>ATS
              India Trust
            </span>
            Child Assistance for{" "}
            <span className="text-primary text-xl font-bold">Better</span>{" "}
            Action Towards Security <br />
            is dedicated to empowering underprivileged and marginalized children
            in Karnataka.
          </SubHeading>
          <SubHeading
            className={
              "font-kannada text-primary text-2xl font-bold tracking-wide"
            }
          >
            ಭದ್ರತೆಯ ಕಡೆಗೆ ಉತ್ತಮ ಕ್ರಮಕ್ಕೆಮಕ್ಕಳ ಸಹಾಯ
          </SubHeading>
          <div className="flex gap-10">
            <PrimaryButton>Donate Now</PrimaryButton>
            <SecondaryButton>Learn More</SecondaryButton>
          </div>
          <HighLight className="mt-5">
            80G Tax Benefit Eligible -- Donations are tax deductible
          </HighLight>
        </div>
        <div className="h-full w-full rounded-2xl border border-black bg-white p-4"></div>
      </div>
    </Container>
  );
};
