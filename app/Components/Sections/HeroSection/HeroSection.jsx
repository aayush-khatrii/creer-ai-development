import Image from "next/image";
import React from "react";
import { FaArrowRight } from "react-icons/fa6";

export default function HeroSection() {
  return (
    <div className="relative flex justify-center h-[665px] w-full">
      <div className="flex box-layout p-18 px-0 justify-between items-center">
        <div className="flex flex-col w-[55%]">
          <h1 className="text-[52px]/[1.3] font-bold">
            AI Development <br /> Services in India
          </h1>
          <p className="text-[23px] py-8">
            Harness cutting-edge AI solutions to automate workflows, boost
            efficiency, and unlock smarter decision-making for your business.
          </p>
          <button className="animated-btn rounded-tl-[0]!">
            <FaArrowRight className="icon left_side_arrow" />
            CONSULT OUR AI EXPERTS
            <FaArrowRight className="icon right_side_arrow" />
          </button>
        </div>
        <form action="none" className="flex-none bg-[var(--primary-color)] min-w-[500px] h-full">
          hello
        </form>
      </div>
      <Image
        src={"/assets/hero-img.webp"}
        alt="hero-image"
        fill
        sizes={"100%"}
        style={{ zIndex: -1, objectFit: "cover" }}
      />
    </div>
  );
}
