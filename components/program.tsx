import React from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { SubHeading } from "./subHeading";
import { Check, CheckCircle, Heart } from "lucide-react";

export const Program = () => {
  return (
    <Container className="py-20">
      <div className="flex items-baseline-last justify-between">
        <Heading>
          Pillars of Our <span className="text-primary">Impact</span>
        </Heading>
        <SubHeading className="text-md max-w-xl font-normal">
          Beyond charity, we build systems of change. Through integrated health,
          education, and community-led initiatives, we create the sustainable
          environment every child needs to thrive.
        </SubHeading>
      </div>
      <div className="my-5 flex divide-x-2 divide-neutral-400 border-2 border-neutral-400">
        <div className="flex w-full flex-col divide-y-2 divide-neutral-400">
          <div className="bg-primary/10 flex flex-1 items-start gap-4 p-6">
            <Heart className="bg-primary/20 text-primary size-10 shrink-0 rounded-md p-1" />
            <div>
              <h6 className="text-heading font-baloo text-lg font-bold tracking-wide">
                Education & Life Skills
              </h6>
              <p className="text-heading/70 text-md font-kannada font-normal tracking-tight">
                Breaking the Cycle Through Knowledge
              </p>
            </div>
          </div>
          <div className="flex flex-1 items-start gap-4 border-b-2 border-orange-500 bg-gradient-to-br from-orange-100 via-orange-100 to-transparent p-6">
            <Heart className="bg-primary/20 text-primary size-10 shrink-0 rounded-md p-1" />
            <div className="flex flex-col gap-4">
              <h6 className="text-heading font-baloo text-lg font-bold tracking-wide">
                Education & Life Skills
              </h6>
              <p className="text-heading/70 text-md font-kannada font-normal tracking-tight">
                Breaking the Cycle Through Knowledge
              </p>
            </div>
          </div>
          <div className="bg-primary/10 flex flex-1 items-start gap-4 p-6">
            <Heart className="bg-primary/20 text-primary size-10 shrink-0 rounded-md p-1" />
            <div>
              <h6 className="text-heading font-baloo text-lg font-bold tracking-wide">
                Education & Life Skills
              </h6>
              <p className="text-heading/70 text-md font-kannada font-normal tracking-tight">
                Breaking the Cycle Through Knowledge
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-start gap-2 p-4">
          <p className="text-primary bg-primary/20 w-fit rounded-md px-4 py-2 font-bold">
            Education & Life Skills
          </p>
          <p className="text-heading font-kannada mt-2 text-2xl font-bold">
            Breaking the Cycle Through Knowledge
          </p>
          <p>
            Education is the ultimate equalizer. We don't just focus on
            enrollment; we focus on{" "}
            <span className="font-bold">"Holistic Development."</span> Our
            programs equip children with critical thinking, digital literacy,
            and core values to navigate the modern world.
          </p>
          <ul className="list-none space-y-2">
            <li className="flex items-start gap-4">
              <Check className="text-primary bg-primary/20 mt-1 size-5 flex-shrink-0 rounded-md p-1" />
              <div className="flex flex-col">
                <p className="text-heading m-0 font-semibold">
                  Inclusive Access
                </p>
                <p className="m-0 text-gray-600">
                  Bridging the gap for children from the most marginalized
                  backgrounds.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Check className="text-primary bg-primary/20 mt-1 size-5 flex-shrink-0 rounded-md p-1" />
              <div className="flex flex-col gap-1">
                <p className="text-heading m-0 font-semibold">
                  Future Readiness
                </p>
                <p className="m-0 text-gray-600">
                  Training in life skills and mental resilience beyond standard
                  textbooks.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Check className="text-primary bg-primary/20 mt-1 size-5 flex-shrink-0 rounded-md p-1" />
              <div className="flex flex-col gap-1">
                <p className="text-heading m-0 font-semibold">
                  Barrier Removal
                </p>
                <p className="m-0 text-gray-600">
                  Eliminating the socio-economic hurdles that lead to school
                  dropouts.
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <p className="text-md text-footer/80 mt-16 text-center tracking-widest">
        Together, We Can Build a Brighter Future Your support empowers children
        to learn, grow, and build a better tomorrow.
      </p>
    </Container>
  );
};
