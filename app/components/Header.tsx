"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export function Header() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleShow = () => {
      setShow(window.scrollY > 100);
    };

    window.addEventListener("scroll", handleShow);
    return () => {
      window.removeEventListener("scroll", handleShow);
    };
  }, []);

  return (
    <div
      className={`fixed top-0 w-full h-16 p-5 z-10 flex justify-between items-center transition-all ease-in duration-500 ${
        show ? "bg-black" : ""
      }`}
    >
      <Link href="/" className="fixed left-5">
        <span className="text-lg md:text-xl font-extrabold tracking-tight cursor-pointer select-none">
          Movie<span className="text-brand-accent">Explorer</span>
        </span>
      </Link>
    </div>
  );
}
