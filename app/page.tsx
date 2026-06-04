import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { NewsCard } from "@/components/site/news-card";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NEWS, STATS, PILLARS } from "@/lib/data";
import { MEMBERS } from "@/lib/members";

export default function Home() {
  const [feature, ...rest] = NEWS;
  const chair = MEMBERS.find((m) => m.area === "ประธาน");

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-surface">
        {/* ember glow */}
        <div
          className="pointer-events-none absolute -right-[10%] -top-[30%] size-[64vw] max-w-[880px] rounded-full opacity-80 blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(255,81,0,0.15), rgba(255,81,0,0.04) 45%, transparent 68%)",
          }}
        />
        {/* faint Thai PBS mark watermark */}
        <Image
          src="/brand/thaipbs-mark.svg"
          alt=""
          aria-hidden
          width={430}
          height={548}
          className="pointer-events-none absolute -right-10 top-1/2 hidden h-[120%] -translate-y-1/2 opacity-[0.05] lg:block"
        />

        <div className="relative mx-auto max-w-[1280px] px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
          <Reveal delay={1}>
            <h1 className="display-1 max-w-[16ch] text-ink">
              กำกับสื่อสาธารณะด้วย<span className="text-ember">ความโปร่งใส</span> เพื่อประชาชนทุกคน
            </h1>
          </Reveal>

          <Reveal delay={2}>
            <p className="mt-7 max-w-[52ch] text-lg leading-relaxed text-muted sm:text-xl">
              คณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.)
              กำหนดทิศทาง กำกับดูแล และตรวจสอบการดำเนินงาน เพื่อให้ Thai PBS เป็นสื่อสาธารณะที่เป็นอิสระและเป็นของทุกคน
            </p>
          </Reveal>

          <Reveal delay={3}>
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button asChild size="lg">
                <Link href="/about">
                  รู้จักคณะกรรมการ <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/missions">ภารกิจและรายงาน</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ NEWS (new layout) ============ */}
      <section className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading title="ข่าวสารและกิจกรรม" />
          <Link href="/news" className="group inline-flex items-center gap-2 font-heading text-lg font-bold text-ember-deep">
            ดูทั้งหมด
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>

        {/* Featured horizontal card */}
        <Reveal className="mt-12">
          <Link
            href={feature.href}
            className="group grid overflow-hidden rounded-3xl border border-line bg-paper transition-all duration-500 hover:border-line-strong hover:shadow-[0_36px_70px_-44px_rgba(11,16,24,0.5)] lg:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
              <Image
                src={feature.image}
                alt={feature.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <div className="flex items-center gap-3">
                <Badge variant="ember">{feature.category}</Badge>
                <time className="font-body text-sm text-faint">{feature.date}</time>
              </div>
              <h3 className="mt-5 font-heading text-3xl font-bold leading-tight text-ink transition-colors group-hover:text-ember-deep sm:text-4xl">
                {feature.title}
              </h3>
              <p className="mt-4 leading-relaxed text-muted">{feature.excerpt}</p>
              <span className="mt-7 inline-flex items-center gap-2 font-heading text-lg font-bold text-ember-deep">
                อ่านรายละเอียด
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* 3-up grid */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(0, 3).map((n, i) => (
            <Reveal key={n.id} delay={(i % 3) as 0 | 1 | 2}>
              <NewsCard item={n} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ ABOUT (dark) ============ */}
      <section className="grain relative overflow-hidden bg-ink text-[#cdd5e0]">
        <div
          className="pointer-events-none absolute -left-[10%] -top-[20%] size-[44vw] max-w-[640px] rounded-full opacity-60 blur-2xl"
          style={{ background: "radial-gradient(circle, rgba(255,81,0,0.14), transparent 65%)" }}
        />
        <div className="relative mx-auto grid max-w-[1280px] items-start gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <div>
            <SectionHeading title={<>ผู้กำหนดทิศทางของสื่อสาธารณะไทย</>} invert />
            <Reveal delay={2}>
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-[#aab5c4]">
                คณะกรรมการนโยบายเป็นองค์กรสูงสุดในการกำหนดนโยบาย กำกับดูแล และตรวจสอบการดำเนินงานของ ส.ส.ท.
                ภายใต้พระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. 2551
              </p>
            </Reveal>
            <Reveal delay={3}>
              <Button asChild variant="primary" size="lg" className="mt-8">
                <Link href="/about">
                  อ่านเพิ่มเติม <ArrowRight />
                </Link>
              </Button>
            </Reveal>
          </div>

          <Reveal delay={2}>
            <div className="overflow-hidden rounded-2xl border border-white/12">
              {PILLARS.map((p) => (
                <div
                  key={p.no}
                  className="flex items-start gap-5 border-b border-white/10 bg-white/[0.03] p-6 transition-colors last:border-b-0 hover:bg-white/[0.06]"
                >
                  <span className="font-heading text-2xl font-black leading-none text-ember">{p.no}</span>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">{p.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#94a0b1]">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="bg-ember">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px bg-white/25 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-ember px-6 py-12 text-center text-white sm:py-16">
              <div className="font-heading text-5xl font-black leading-none sm:text-6xl">{s.n}</div>
              <div className="mt-3 text-sm text-white/90">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ BOARD — leadership feature ============ */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-28">
          <Reveal className="flex flex-wrap items-center justify-between gap-6">
            <SectionHeading title="คณะกรรมการนโยบาย ชุดปัจจุบัน" />
            {/* avatar cluster → board */}
            <Link
              href="/board"
              className="group inline-flex items-center gap-4 rounded-full border border-line bg-paper p-2 pr-6 transition-all hover:border-line-strong hover:shadow-[0_20px_40px_-28px_rgba(11,16,24,0.4)]"
            >
              <span className="flex -space-x-3">
                {MEMBERS.map((m) => (
                  <span
                    key={m.slug}
                    className="relative size-10 overflow-hidden rounded-full ring-2 ring-paper"
                  >
                    <Image src={m.photo} alt={m.name} fill sizes="40px" className="object-cover object-top" />
                  </span>
                ))}
              </span>
              <span className="text-left">
                <span className="block font-heading text-base font-bold leading-none text-ink">
                  กรรมการนโยบาย 9 ท่าน
                </span>
                <span className="mt-1 flex items-center gap-1 font-heading text-sm font-bold text-ember-deep">
                  ดูรายชื่อทั้งหมด
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </Link>
          </Reveal>

          {chair && (
            <Reveal delay={1} className="mt-12">
              <div className="grid overflow-hidden rounded-[2rem] border border-line bg-paper shadow-[0_50px_90px_-60px_rgba(11,16,24,0.55)] lg:grid-cols-[0.78fr_1fr]">
                {/* portrait */}
                <div className="relative aspect-[4/3] bg-gradient-to-br from-surface to-surface-2 sm:aspect-[16/9] lg:aspect-auto lg:min-h-[480px]">
                  <Image
                    src={chair.photo}
                    alt={chair.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-ink/80 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur">
                    ประธานกรรมการนโยบาย
                  </span>
                </div>

                {/* content */}
                <div className="flex flex-col justify-center gap-7 p-8 sm:p-12 lg:p-14">
                  <div>
                    <h3 className="display-3 text-ink">{chair.name}</h3>
                    <p className="mt-2 text-lg text-muted">{chair.role}</p>
                  </div>

                  <p className="border-l-2 border-ember pl-5 text-lg leading-relaxed text-slate">
                    นำคณะกรรมการนโยบาย ผู้ทรงคุณวุฒิ 9 ท่าน จาก 3 ด้านความเชี่ยวชาญ
                    ในการกำหนดนโยบาย กำกับดูแล และตรวจสอบการดำเนินงาน
                    เพื่อให้ Thai PBS เป็นสื่อสาธารณะที่เป็นอิสระและเป็นของทุกคน
                  </p>

                  <div className="flex flex-wrap gap-3">
                    <Button asChild size="lg">
                      <Link href={`/board/${chair.slug}`}>
                        ดูประวัติประธาน <ArrowRight />
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg">
                      <Link href="/board">ดูกรรมการทั้งหมด 9 ท่าน</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
