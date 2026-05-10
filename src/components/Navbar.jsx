"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-lg border-b border-border/40 transition-colors">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="/" className="text-lg font-semibold text-text tracking-tight hover:text-accent transition-colors">
          GlassMan<span className="text-accent">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm transition-colors ${
                  isActive ? "text-accent font-medium" : "text-muted/80 hover:text-text"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="flex items-center gap-3 pl-6 border-l border-border/40">
            <ThemeToggle />
            <a
              href="/resume.jpg"
              target="_blank"
              className="px-4 py-1.5 bg-accent text-white text-xs font-medium rounded-md hover:bg-accent-hover transition-colors"
            >
              Resume
            </a>
          </div>
        </div>
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle />
          <button className="text-text" onClick={() => setOpen(!open)} aria-label="Menu">
            {open ? <HiX size={20} /> : <HiMenu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-surface border-t border-border/40 px-6 pb-6 pt-3 flex flex-col gap-4 transition-colors">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm text-muted hover:text-text transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/resume.jpg"
            target="_blank"
            onClick={() => setOpen(false)}
            className="text-sm px-4 py-2 bg-accent text-white rounded-md hover:bg-accent-hover transition-colors self-start"
          >
            Resume
          </a>
        </div>
      )}
    </nav>
  );
}
