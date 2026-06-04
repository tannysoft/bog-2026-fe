import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GraduationCap, Briefcase, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { TitleMark } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MEMBERS, AREA_LABELS } from "@/lib/members";

export function generateStaticParams() {
  return MEMBERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const m = MEMBERS.find((x) => x.slug === slug);
  return { title: m?.name ?? "กรรมการนโยบาย", description: m ? `${m.name} — ${m.role}` : undefined };
}

export default async function MemberDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = MEMBERS.find((x) => x.slug === slug);
  if (!m) notFound();

  const others = MEMBERS.filter((x) => x.slug !== slug && x.area === m.area).slice(0, 3);
  const fallback = MEMBERS.filter((x) => x.slug !== slug).slice(0, 3);
  const related = (others.length ? others : fallback).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line bg-surface">
        <div
          className="pointer-events-none absolute -right-[8%] -top-[30%] size-[40vw] max-w-[560px] rounded-full opacity-70 blur-2xl"
          style={{ background: "radial-gradient(circle, rgba(255,81,0,0.13), transparent 70%)" }}
        />
        <div className="relative mx-auto max-w-[1120px] px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-8 sm:gap-12 md:grid-cols-[300px_1fr] md:items-end">
            <Reveal delay={1}>
              <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-2xl border border-line bg-surface-2 shadow-[0_30px_60px_-36px_rgba(11,16,24,0.5)]">
                <Image
                  src={m.photo}
                  alt={m.name}
                  fill
                  priority
                  sizes="300px"
                  className="object-cover"
                />
              </div>
            </Reveal>

            <Reveal delay={2}>
              <Badge variant={m.area === "ประธาน" ? "ember" : "soft"}>
                {m.area === "ประธาน" ? "ประธานกรรมการนโยบาย" : AREA_LABELS[m.area]}
              </Badge>
              <h1 className="display-2 mt-4 text-ink">{m.name}</h1>
              <p className="mt-3 text-lg text-muted">{m.role}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          {m.education.length > 0 && (
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <TitleMark />
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">ประวัติการศึกษา</h2>
              </div>
              <ul className="space-y-4">
                {m.education.map((e, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-ember-tint text-ember-deep">
                      <GraduationCap className="size-[18px]" />
                    </span>
                    <p className="leading-relaxed text-slate">{e}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {m.experience.length > 0 && (
            <Reveal delay={1}>
              <div className="mb-6 flex items-center gap-3">
                <TitleMark />
                <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">ประสบการณ์</h2>
              </div>
              <ul className="space-y-3">
                {m.experience.map((e, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-2 text-slate">
                      <Briefcase className="size-[18px]" />
                    </span>
                    <p className="leading-relaxed text-slate">{e}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
          <Reveal className="mb-10 flex items-end justify-between gap-6">
            <div className="flex items-center gap-3">
              <TitleMark />
              <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">กรรมการท่านอื่น</h2>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href="/board">
                ดูทั้งหมด <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={(i % 3) as 0 | 1 | 2}>
                <Link href={`/board/${r.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface-2">
                    <Image
                      src={r.photo}
                      alt={r.name}
                      fill
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 font-heading text-lg font-bold leading-tight text-ink transition-colors group-hover:text-ember-deep">
                    {r.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{r.role}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
