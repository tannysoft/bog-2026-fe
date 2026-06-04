import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { MEMBERS, type Member } from "@/lib/members";

export const metadata: Metadata = {
  title: "รายชื่อกรรมการนโยบาย",
  description: "ทำเนียบคณะกรรมการนโยบาย ส.ส.ท. ชุดปัจจุบัน ทั้ง 9 ท่าน",
};

export default function BoardPage() {
  return (
    <>
      <PageHero
        title="คณะกรรมการนโยบาย ชุดปัจจุบัน"
        intro="ผู้ทรงคุณวุฒิ 9 ท่าน ที่ผ่านกระบวนการสรรหาอันโปร่งใส ทำหน้าที่กำหนดนโยบายและกำกับดูแลสื่อสาธารณะเพื่อประโยชน์ของประชาชน"
        crumbs={[{ label: "รายชื่อกรรมการ" }]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1080px] grid-cols-2 justify-items-center gap-x-6 gap-y-12 sm:grid-cols-3">
          {MEMBERS.map((m, i) => (
            <Reveal key={m.slug} delay={(i % 3) as 0 | 1 | 2} className="w-full">
              <MemberCard m={m} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

function MemberCard({ m }: { m: Member }) {
  return (
    <Link href={`/board/${m.slug}`} className="group block text-center">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-surface-2">
        <Image
          src={m.photo}
          alt={m.name}
          fill
          sizes="(max-width: 640px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-3 right-3 flex size-9 translate-y-2 items-center justify-center rounded-full bg-ember text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <h3 className="mt-5 font-heading text-2xl font-bold leading-tight text-ink transition-colors group-hover:text-ember-deep sm:text-[1.7rem]">
        {m.name}
      </h3>
      <p className="mt-1 text-[0.95rem] leading-snug text-muted">{m.role}</p>
    </Link>
  );
}
