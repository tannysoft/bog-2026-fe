import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./reveal";
import { TitleMark } from "./section-heading";

type Crumb = { label: string; href?: string };

export function PageHero({
  title,
  intro,
  crumbs = [],
}: {
  /** เลิกแสดงแล้ว — เก็บไว้เพื่อความเข้ากันได้ */
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  crumbs?: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      {/* ember glow */}
      <div
        className="pointer-events-none absolute -right-[8%] -top-[40%] size-[42vw] max-w-[620px] rounded-full opacity-70 blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(255,81,0,0.14), rgba(255,81,0,0.04) 45%, transparent 70%)",
        }}
      />
      <div className="relative mx-auto max-w-[1280px] px-5 pb-14 pt-12 sm:px-8 sm:pb-20 sm:pt-16">
        <Reveal>
          <nav className="mb-7 flex flex-wrap items-center gap-1.5 text-sm text-faint" aria-label="breadcrumb">
            <Link href="/" className="transition hover:text-ember-deep">
              หน้าแรก
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" />
                {c.href ? (
                  <Link href={c.href} className="transition hover:text-ember-deep">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-muted">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        </Reveal>

        <Reveal delay={1}>
          <div className="flex gap-3 sm:gap-4">
            <TitleMark />
            <h1 className="display-2 text-ink">{title}</h1>
          </div>
        </Reveal>

        {intro && (
          <Reveal delay={2}>
            <p className="mt-6 max-w-[62ch] pl-[calc(0.75rem+6px)] text-lg leading-relaxed text-muted sm:pl-[calc(1rem+6px)]">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
