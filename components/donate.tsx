"use client"
import React, { useState } from "react";
import { Container } from "./container";
import { Heading } from "./heading";
import { SubHeading } from "./subHeading";
import { PrimaryButton, SecondaryButton } from "./button";

export const Donate = () => {
    const [activeTab, setActiveTab] = useState<"mangaluru" | "bengaluru">(
      "mangaluru",
    );
  return (
    <Container className="py-20">
      <div className="flex items-baseline-last justify-between">
        <Heading>
          Stand With Us. <br />{" "}
          <span className="text-primary">Make a Difference.</span>
        </Heading>
        <SubHeading className="text-md max-w-xl font-normal">
          When we come together, our collective action becomes unstoppable. Your
          support helps us build a future where every child lives with dignity
          and hope.
        </SubHeading>
      </div>
      <div className="grid grid-cols-1 items-center md:grid-cols-2">
        <div className="max-w-xl">
          <SubHeading>
            When we come together—when you join hands with others who care—our
            collective action becomes unstoppable. At CABATS INDIA TRUST, your
            kindness is more than a donation; it is a 'Helping Hand' that
            provides the essential tools for a child to build their own future.
          </SubHeading>
          <SubHeading>
            From providing critical healthcare in Mangalore to fostering quality
            education in Bengaluru, your contribution helps us reach the most
            vulnerable, ensuring they can finally speak, learn, grow, and dream.
          </SubHeading>
          <div className="flex items-center gap-4 rounded-lg border border-amber-300 p-4">
            <p className="bg-primary/20 text-primary w-fit shrink-0 rounded-full p-4 text-lg font-bold">
              80G
            </p>
            <div className="flex max-w-md flex-col items-start gap-2">
              <p className="text-heading font-semibold tracking-wide">
                Tax Benefits Under Section 80G
              </p>
              <p className="text-md font-normal">
                Your contributions are eligible for tax exemption. Every rupee
                you give goes further.
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-center gap-10">
            <PrimaryButton>Donate Via UPI</PrimaryButton>
            <SecondaryButton>Call to Donate</SecondaryButton>
          </div>
          <p className="text-md mt-5 font-normal">
            Need assistance with your donation? Call our support team at +91
            98804 47390
          </p>
        </div>
        <div className="flex h-full w-full items-center justify-center p-6">
          <div className="w-full max-w-sm rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
            {/* Tabs */}
            <div className="mb-6 flex rounded-lg border border-neutral-200 p-1">
              <button
                onClick={() => setActiveTab("mangaluru")}
                className={`flex-1 rounded-md py-1.5 text-sm font-medium transition-all ${
                  activeTab === "mangaluru"
                    ? "bg-primary text-white shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700"
                }`}
              >
                Mangaluru
              </button>
              <button
                onClick={() => setActiveTab("bengaluru")}
                className={`flex-1 rounded-md py-1.5 text-sm font-medium transition-all ${
                  activeTab === "bengaluru"
                    ? "bg-primary text-white shadow-sm"
                    : "text-neutral-500 hover:text-neutral-700"
                }`}
              >
                Bengaluru
              </button>
            </div>

            {/* Heading */}
            <h3 className="mb-4 text-center text-lg font-bold text-neutral-800">
              Donate with UPI
            </h3>

            {/* QR Placeholder */}
            <div className="mb-4 flex items-center justify-center rounded-xl border-2 border-dashed border-amber-300 bg-amber-50 p-8">
              <div className="flex flex-col items-center gap-2 text-neutral-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                  <circle cx="17.5" cy="17.5" r="1.5" />
                </svg>
                <span className="text-sm">Place QR here</span>
              </div>
            </div>

            {/* UPI ID */}
            <p className="mb-4 text-center text-sm text-neutral-600">
              UPI:{" "}
              <span className="font-bold text-neutral-800">
                {activeTab === "mangaluru"
                  ? "cabatsindia@okicici"
                  : "cabatsbengaluru@okicici"}
              </span>
            </p>

            <hr className="mb-4 border-neutral-200" />

            {/* Bank Details */}
            <p className="mb-3 text-center text-sm font-medium text-neutral-500">
              Union Bank of India
            </p>

            {activeTab === "mangaluru" ? (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Account</span>
                  <span className="font-bold text-neutral-800">
                    CABATS INDIA TRUST
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">TID No.</span>
                  <span className="font-bold text-neutral-800">33567301</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Branch</span>
                  <span className="font-bold text-neutral-800">Mangaluru</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Address</span>
                  <span className="text-right font-bold text-neutral-800">
                    Telecom Apt, Attavar, Mangaluru
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Account</span>
                  <span className="font-bold text-neutral-800">
                    CABATS INDIA TRUST
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">TID No.</span>
                  <span className="font-bold text-neutral-800">33567301</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Branch</span>
                  <span className="font-bold text-neutral-800">
                    Ramamurthy Nagar
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Address</span>
                  <span className="max-w-[60%] text-right font-bold text-neutral-800">
                    Papamma Layout, Bengaluru
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <p className="text-md text-footer/80 mt-16 text-center tracking-widest">
        Together, We Can Build a Brighter Future Your support empowers children
        to learn, grow, and build a better tomorrow.
      </p>
    </Container>
  );
};
