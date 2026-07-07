"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/constants/site";

import Container from "@/components/layout/Container";
import Logo from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";

const navLinks = [
  {
    title: "Features",
    href: "#features",
  },
  {
    title: "How It Works",
    href: "#how-it-works",
  },
  {
    title: "Pricing",
    href: "#pricing",
  },
  {
    title: "FAQ",
    href: "#faq",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Logo />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="text-sm font-medium text-zinc-400 transition-all duration-300 hover:text-white"
              >
                {item.title}
              </Link>
            ))}
          </nav>

          {/* Desktop Buttons */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button
              variant="ghost"
              className="text-zinc-300 hover:text-white"
            >
              Login
            </Button>

            <Button className="rounded-xl bg-blue-600 px-5 hover:bg-blue-700">
              Get Started
            </Button>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-white lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="border-t border-white/10 py-6 lg:hidden">
            <nav className="flex flex-col gap-5">
              {navLinks.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-zinc-300 transition hover:text-white"
                >
                  {item.title}
                </Link>
              ))}

              <Button
                variant="ghost"
                className="justify-start text-zinc-300"
              >
                Login
              </Button>

              <Button className="bg-blue-600 hover:bg-blue-700">
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}