"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  Home,
  Info,
  LockKeyhole,
  Phone,
  Archive,
  GraduationCap,
  PenLine,
  PhoneCall,
  SquareArrowOutUpRight,
} from "lucide-react";
import { topics } from "@/app/data/columns";
import { site } from "@/app/data/site";
import { topicIcons } from "./topicIcons";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const columnTopics = topics.map((topic) => ({
  title: topic.title,
  href: `/archive?topic=${topic.id}`,
  description: topic.description,
  icon: topicIcons[topic.id],
}));

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about", label: "About", icon: Info },
  { href: "/opinion", label: "Opinion", icon: PenLine },
];
const laterNavLinks = [
  {
    href: "/about#education-experience",
    label: "Education & Experience",
    icon: GraduationCap,
  },
  { href: "/contact-us", label: "Contact", icon: Phone },
];

const itemClass =
  "text-white text-base whitespace-nowrap rounded-xl font-semibold transform duration-300 transition-all hover:bg-white/10 hover:-translate-y-1 px-1.5 xl:px-3 py-2";

const mobileTopicLinks = columnTopics.map((p) => ({
  href: p.href,
  label: p.title,
  icon: p.icon,
}));

function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [mobileTopicsOpen, setMobileTopicsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      id="animated-navbar"
      className={`fixed top-0 left-0 right-0 z-50 px-4 py-3
        transition-all duration-500 ease-in-out
        ${scrolled ? "bg-[#021B2C] shadow-md" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Button
              variant="default"
              size="icon"
              className="lg:hidden bg-white hover:bg-white my-2 rounded-full text-[#021B2C] h-10 w-10"
            >
              <Menu className="h-10 w-10 text-2xl " />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <div className="flex flex-row gap-2 mx-2">
            <Link
              href="/contact-us"
              // target="_blank"
            >
              {" "}
              <Button
                variant="default"
                size="icon"
                className="lg:hidden bg-white hover:bg-white my-2 rounded-full text-[#021B2C] h-10 w-10"
              >
                <SquareArrowOutUpRight className="h-10 w-10 text-2xl " />
                <span className="sr-only">Contact</span>
              </Button>
            </Link>
            <Button
              variant="default"
              size="icon"
              className="lg:hidden bg-white hover:bg-white my-2 rounded-full text-[#021B2C] h-10 w-10"
            >
              <a
                href={site.whatsappChannel}
                aria-label="The Indus Channel on WhatsApp"
                target="_blank"
                rel="noreferrer"
                className="flex gap-2 justify-center w-full px-4"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 text-[#25D366]"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.126 1.533 5.859L0 24l6.335-1.51A11.955 11.955 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.374l-.36-.214-3.732.889.939-3.63-.235-.374A9.818 9.818 0 1112 21.818z" />
                </svg>
              </a>
            </Button>
          </div>
          <SheetContent
            side="left"
            className="w-[300px] sm:w-[350px] bg-[#021B2C] text-white border-white/10 p-0 overflow-y-auto"
          >
            <div className="flex h-20 items-center border-b border-white/10  px-2">
              <Link href="/" onClick={() => setIsOpen(false)}>
                <Image
                  src={site.logo}
                  alt="Tayyab Awan, home"
                  width={100}
                  height={100}
                  className="w-32 h-18 object-contain"
                  priority
                />
              </Link>
            </div>
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:text-white"
                >
                  <link.icon className="h-5 w-5 text-white" />
                  {link.label}
                </Link>
              ))}

              <div>
                <button
                  onClick={() => setMobileTopicsOpen(!mobileTopicsOpen)}
                  className="flex items-center justify-between w-full gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:text-white"
                >
                  <div className="flex items-center gap-3">
                    <Archive className="h-5 w-5 text-white" />
                    Archive
                  </div>
                  <svg
                    className={`h-4 w-4 transition-transform duration-200 ${mobileTopicsOpen ? "rotate-180" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {mobileTopicsOpen && (
                  <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-white/20 pl-4">
                    {mobileTopicLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/70 transition-all hover:bg-white/10 hover:text-white"
                      >
                        <link.icon className="h-4 w-4 text-white flex-shrink-0" />
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {laterNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white/80 transition-all hover:bg-white/10 hover:text-white"
                >
                  <link.icon className="h-5 w-5 text-white" />
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="lg:hidden flex flex-col w-full items-center gap-3 text-white ">
              <Link
                href={site.phoneLink}
                className="flex gap-2 justify-center w-full px-4"
              >
                <button className="bg-white flex justify-center gap-4 text-[#021B2C] px-6 w-full py-3 rounded-xl font-semibold transition transform duration-300 hover:-translate-y-1">
                  {site.phone}
                </button>
              </Link>
              <Link href="/opinion" className="w-full px-4">
                <button className="bg-white text-[#021B2C] px-6 w-full py-3 rounded-xl font-semibold transition transform duration-300 hover:-translate-y-1">
                  Read Opinion
                </button>
              </Link>
              <Link
                href="/admin"
                prefetch={false}
                onClick={() => setIsOpen(false)}
                className="mx-4 mb-6 flex items-center justify-center gap-2 self-stretch rounded-xl border border-white/50 px-6 py-3 font-semibold transition hover:bg-white hover:text-[#021B2C]"
              >
                <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                Admin
              </Link>
            </div>
          </SheetContent>
        </Sheet>

        <div className="hidden lg:flex ">
          <NavigationMenu>
            <NavigationMenuList className="gap-1 ">
              <div className="flex h-10 items-center  ">
                <Link href="/" onClick={() => setIsOpen(false)}>
                  <Image
                    src={site.logo}
                    alt="Tayyab Awan, home"
                    width={140}
                    height={80}
                    className="w-24 xl:w-32 h-24 object-contain"
                    priority
                  />
                </Link>
              </div>
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link href={link.href} className={itemClass}>
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}

              <NavigationMenuItem>
                <NavigationMenuTrigger className="text-white text-base font-semibold px-1.5 xl:px-3">
                  <Link href="/archive">Archive</Link>
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[640px] grid-cols-2 gap-1 p-4 lg:w-[780px] lg:grid-cols-3">
                    {columnTopics.map((program) => (
                      <li key={program.title}>
                        <NavigationMenuLink asChild>
                          <Link
                            href={program.href}
                            className="flex items-start gap-3 rounded-lg p-3 text-sm transition-colors hover:bg-[#021B2C] hover:text-[#021B2C]-foreground group"
                          >
                            <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-[#021B2C]/10 text-[#021B2C] group-hover:bg-[#021B2C] group-hover:text-[white] transition-colors">
                              <program.icon className="h-4 w-4" />
                            </div>
                            <div className="flex flex-col gap-0.5">
                              <div className="font-semibold leading-none  text-[#021B2C]">
                                {program.title}
                              </div>
                              <div className="line-clamp-2 text-xs leading-snug text-[#021B2C]">
                                {program.description}
                              </div>
                            </div>
                          </Link>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-border p-4"></div>
                </NavigationMenuContent>
              </NavigationMenuItem>
              {laterNavLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link href={link.href} className={itemClass}>
                    {link.label}
                  </Link>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>
        <div className="hidden lg:flex items-center gap-3 text-white py-4">
          <Link href={site.phoneLink} className="hidden min-[1500px]:flex gap-2 justify-center ">
            <PhoneCall />
            <h3>{site.phone}</h3>
          </Link>
          <Link href="/opinion" className="flex gap-2 justify-center ">
            <button className="bg-white text-[#021B2C] px-4 xl:px-6 py-3 rounded-xl font-semibold whitespace-nowrap transition transform duration-300 hover:-translate-y-1">
              Read Opinion
            </button>
          </Link>
          {/* The dashboard asks for a sign-in; this is only a shortcut to it. */}
          <Link
            href="/admin"
            prefetch={false}
            className="flex items-center gap-2 rounded-xl border border-white/50 px-3 xl:px-5 py-3 font-semibold whitespace-nowrap transition transform duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#021B2C]"
          >
            <LockKeyhole className="h-4 w-4" aria-hidden="true" />
            Admin
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SiteNavigation;
