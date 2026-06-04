"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Search, ChevronDown } from "lucide-react";
import { NAV } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      {/* Utility bar */}
      <div className="bg-ink text-[#c7cedb]">
        <div className="mx-auto flex min-h-[38px] max-w-[1280px] items-center justify-between gap-4 px-5 text-xs sm:px-8">
          <div className="flex items-center gap-2 truncate">
            <span className="text-ember">●</span>
            <span className="truncate text-[#9aa6b8]">
              องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <button className="rounded px-2 py-1 text-[#c7cedb] transition hover:bg-white/10 hover:text-white">
              ก<sup>+</sup>
            </button>
            <span className="mx-1 h-3.5 w-px bg-white/15" />
            <span className="px-2 py-1 font-medium text-ember">TH</span>
            <a
              href="https://en.thaipbs.or.th/"
              className="rounded px-2 py-1 transition hover:bg-white/10 hover:text-white"
            >
              EN
            </a>
            <span className="mx-1 h-3.5 w-px bg-white/15" />
            <button
              aria-label="ค้นหา"
              className="flex items-center gap-1.5 rounded px-2 py-1 transition hover:bg-white/10 hover:text-white"
            >
              <Search className="size-3.5" /> ค้นหา
            </button>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b transition-all duration-300",
          scrolled
            ? "border-line bg-white/90 shadow-[0_10px_40px_-28px_rgba(11,16,24,0.5)] backdrop-blur-xl"
            : "border-transparent bg-white/70 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex min-h-[72px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3.5" aria-label="หน้าแรก">
            <Image
              src="/brand/thaipbs-logo.svg"
              alt="Thai PBS"
              width={120}
              height={32}
              priority
              className="h-8 w-auto"
            />
            <span className="h-7 w-px bg-line-strong" />
            <span className="leading-tight">
              <span className="block font-heading text-lg font-bold text-ink">
                คณะกรรมการนโยบาย
              </span>
              <span className="block text-[0.6rem] font-semibold uppercase text-faint">
                Board of Governors
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="เมนูหลัก">
            {NAV.map((item) => {
              const active = isActive(item.href) || !!item.children?.some((c) => isActive(c.href));
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-1 rounded-md px-3 py-2 font-heading text-xl font-bold transition-colors",
                      active ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <ChevronDown className="size-4 transition-transform duration-300 group-hover:rotate-180" />
                    )}
                    <span
                      className={cn(
                        "absolute inset-x-3 bottom-1 h-0.5 origin-left bg-ember transition-transform duration-300",
                        active ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </Link>

                  {item.children && (
                    <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                      <div className="min-w-[230px] overflow-hidden rounded-xl border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgba(11,16,24,0.35)]">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            className={cn(
                              "block rounded-lg px-4 py-2.5 font-heading text-lg font-bold transition-colors",
                              isActive(c.href) ? "bg-surface text-ember-deep" : "text-ink hover:bg-surface hover:text-ember-deep"
                            )}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            className="flex size-10 items-center justify-center rounded-md text-ink lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="เปิดเมนู"
          >
            <Menu className="size-6" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] bg-white transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-8">
          <Image src="/brand/thaipbs-logo.svg" alt="Thai PBS" width={112} height={30} className="h-7 w-auto" />
          <button onClick={() => setOpen(false)} aria-label="ปิดเมนู" className="p-2">
            <X className="size-7" />
          </button>
        </div>
        <nav className="flex flex-col overflow-y-auto px-5 sm:px-8" style={{ maxHeight: "calc(100vh - 80px)" }}>
          {NAV.map((item) => (
            <div key={item.href} className="border-b border-line py-3">
              <Link
                href={item.href}
                className={cn(
                  "block py-1 font-heading text-3xl font-bold transition-colors",
                  isActive(item.href) ? "text-ember-deep" : "text-ink hover:text-ember-deep"
                )}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="mt-1 flex flex-col border-l-2 border-line pl-4">
                  {item.children.map((c) => (
                    <Link
                      key={c.href}
                      href={c.href}
                      className={cn(
                        "py-2 font-heading text-xl font-bold transition-colors",
                        isActive(c.href) ? "text-ember-deep" : "text-muted hover:text-ember-deep"
                      )}
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
