import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <div className="fixed top-0 left-0 flex justify-center bg-white h-[70px] w-full z-10">
      <div className="box-layout flex items-center justify-between">
        <Link href={"/"} className="flex relative h-[50px] w-[130px]">
          <Image
            src={"/assets/creer-logo.webp"}
            alt="creer-logo"
            fill
            sizes={"100%"}
            style={{ objectFit: "contain" }}
          />
        </Link>
        <button className="button-1 p-[10px_20px] rounded-tl-[0]! font-medium">
          GET A FREE QUOTE
        </button>
      </div>
    </div>
  );
}
