import { useState } from "react";
import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { navItems, asset } from "../data.js";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const links = navItems.map((item) => (
    <li key={item.id}>
      <a href={item.href} onClick={close} className="text-lg font-medium transition-colors hover:text-orange-50 lg:text-base">
        {item.label}
      </a>
    </li>
  ));
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-white-97/80 backdrop-blur">
      <div className="container flex h-20 items-center justify-between">
        <a href="#top" aria-label="Skillpath home">
          <img src={asset("images/logo.png")} width={150} height={44} alt="Skillpath" />
        </a>
        <nav className="hidden lg:block" aria-label="Main">
          <ul className="flex items-center gap-8">{links}</ul>
        </nav>
        <a href="#" className="first-bn hidden lg:inline-block">Log in</a>
        <button className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
          <RiMenuLine size={28} />
        </button>
      </div>
      <div className={`nabar ${open ? "active" : "invisible"}`} aria-hidden={!open}>
        <button className="absolute right-5 top-6" onClick={close} aria-label="Close menu">
          <RiCloseLine size={30} />
        </button>
        <ul className="flex flex-col gap-7 text-center">{links}</ul>
        <a href="#" onClick={close} className="first-bn mt-8 w-40 text-center">Log in</a>
      </div>
    </header>
  );
}
