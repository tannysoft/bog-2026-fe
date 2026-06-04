import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { PILLARS, STATS } from "@/lib/data";

export const metadata: Metadata = {
  title: "รู้จักกรรมการนโยบาย",
  description: "ประวัติ บทบาท และวัตถุประสงค์ของคณะกรรมการนโยบาย ส.ส.ท.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="รู้จักกรรมการนโยบาย"
        title="ผู้กำหนดทิศทางของสื่อสาธารณะไทย"
        intro="คณะกรรมการนโยบายเป็นองค์กรสูงสุดในการกำหนดนโยบาย กำกับดูแล และตรวจสอบการดำเนินงานของ ส.ส.ท. ภายใต้พระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. 2551"
        crumbs={[{ label: "รู้จักกรรมการนโยบาย" }]}
      />

      {/* Intro two-column */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal>
            <SectionHeading title="สื่อสาธารณะแห่งแรกของประเทศไทย" />
          </Reveal>
          <Reveal delay={1} className="space-y-5 text-[1.05rem] leading-[1.85] text-slate">
            <p>
              องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.) หรือ{" "}
              <strong className="font-semibold text-ink">Thai PBS</strong>{" "}
              ก่อตั้งขึ้นตามพระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. 2551
              เป็นสื่อสาธารณะที่ดำเนินงานอย่างเป็นอิสระ ปราศจากการแทรกแซงทางการเมืองและธุรกิจ
            </p>
            <p>
              <strong className="font-semibold text-ink">คณะกรรมการนโยบาย</strong>{" "}
              ทำหน้าที่เป็นองค์กรกำหนดนโยบายและกำกับดูแลสูงสุดขององค์การ ประกอบด้วยกรรมการ 9 คน
              ที่มาจากกระบวนการสรรหาอันโปร่งใส ครอบคลุมผู้ทรงคุณวุฒิด้านกิจการสื่อสารมวลชน
              ด้านการบริหารองค์กร และด้านการส่งเสริมประชาธิปไตยและการพัฒนาชุมชนหรือท้องถิ่น
            </p>
            <p>
              ภารกิจสำคัญคือการประกันความเป็นอิสระของกองบรรณาธิการ ดูแลการใช้งบประมาณอย่างคุ้มค่า
              และทำให้ Thai PBS เป็นสื่อสาธารณะที่ประชาชนไว้วางใจ ตรวจสอบได้ และเป็นของทุกคน
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px bg-white/10 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-ink px-6 py-12 text-center sm:py-16">
              <div className="font-heading text-5xl font-black leading-none text-ember sm:text-6xl">
                {s.n}
              </div>
              <div className="mt-3 text-sm text-[#9aa6b8]">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Roles / pillars */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal className="max-w-[52ch]">
          <SectionHeading title="ภารกิจหลัก 4 ด้าน" />
          <p className="mt-4 pl-[calc(0.75rem+6px)] text-muted">
            ขอบเขตการทำงานของคณะกรรมการนโยบาย ภายใต้กรอบกฎหมายและเจตนารมณ์ของการเป็นสื่อสาธารณะ
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.no} delay={(i % 2) as 0 | 1}>
              <div className="group h-full rounded-2xl border border-line bg-paper p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ember hover:shadow-[0_28px_56px_-36px_rgba(11,16,24,0.4)]">
                <span className="font-heading text-5xl font-black leading-none text-surface-2 transition-colors group-hover:text-ember/30">
                  {p.no}
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-ink">{p.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center sm:px-8">
          <div>
            <h2 className="display-3 text-ink">พบกับคณะกรรมการนโยบายทั้ง 9 ท่าน</h2>
            <p className="mt-2 text-muted">ผู้ทรงคุณวุฒิที่ทำหน้าที่กำกับดูแลสื่อสาธารณะเพื่อประชาชน</p>
          </div>
          <Button asChild size="lg">
            <Link href="/board">
              ดูรายชื่อกรรมการ <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
