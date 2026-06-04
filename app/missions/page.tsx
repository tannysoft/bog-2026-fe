import type { Metadata } from "next";
import { Compass, Scale, ShieldCheck, Users, Download } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { PILLARS, DOCS } from "@/lib/data";

export const metadata: Metadata = {
  title: "ภารกิจหลัก",
  description: "บทบาท ภารกิจ และรายงานการดำเนินงานของคณะกรรมการนโยบาย ส.ส.ท.",
};

const ICONS = [Compass, Scale, ShieldCheck, Users];

export default function MissionsPage() {
  return (
    <>
      <PageHero
        eyebrow="ภารกิจหลัก"
        title="บทบาทและความรับผิดชอบ"
        intro="ขอบเขตการทำงานของคณะกรรมการนโยบาย ภายใต้พระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. 2551"
        crumbs={[{ label: "ภารกิจหลัก" }]}
      />

      {/* Missions */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-6 sm:grid-cols-2">
          {PILLARS.map((p, i) => {
            const Icon = ICONS[i];
            return (
              <Reveal key={p.no} delay={(i % 2) as 0 | 1}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-paper p-8 transition-all duration-500 hover:-translate-y-1 hover:border-ember hover:shadow-[0_28px_56px_-36px_rgba(11,16,24,0.4)] sm:p-10">
                  <span className="absolute right-7 top-7 font-heading text-lg text-faint">{p.no}</span>
                  <div className="flex size-14 items-center justify-center rounded-xl bg-surface-2 text-ember-deep transition-colors group-hover:bg-ember group-hover:text-white">
                    <Icon className="size-7" strokeWidth={1.7} />
                  </div>
                  <h3 className="mt-6 font-heading text-2xl font-bold text-ink">{p.title}</h3>
                  <p className="mt-2.5 leading-relaxed text-muted">{p.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Policy / report bands */}
      <section className="bg-ink">
        <div className="mx-auto grid max-w-[1280px] gap-px bg-white/10 px-0 lg:grid-cols-2">
          <div className="grain relative overflow-hidden bg-ink p-8 sm:p-14">
            <span className="eyebrow !text-ember-soft before:!bg-ember-soft">นโยบายและแผน</span>
            <h2 className="display-3 mt-4 text-white">สรุปนโยบายและยุทธศาสตร์</h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-[#9aa6b8]">
              คณะกรรมการนโยบายกำหนดทิศทางและอนุมัติแผนยุทธศาสตร์ขององค์การ
              เพื่อให้การดำเนินงานสอดคล้องกับเจตนารมณ์ของสื่อสาธารณะ และตอบสนองต่อความต้องการของประชาชน
            </p>
          </div>
          <div className="grain relative overflow-hidden bg-ink p-8 sm:p-14">
            <span className="eyebrow !text-ember-soft before:!bg-ember-soft">รายงานการประชุม</span>
            <h2 className="display-3 mt-4 text-white">มติและรายงานต่อสาธารณะ</h2>
            <p className="mt-4 max-w-[42ch] leading-relaxed text-[#9aa6b8]">
              เผยแพร่มติที่ประชุม รายงานการประชุม และรายงานผลการปฏิบัติงานต่อสาธารณะอย่างสม่ำเสมอ
              เพื่อความโปร่งใสและการตรวจสอบได้ของการดำเนินงาน
            </p>
          </div>
        </div>
      </section>

      {/* Documents */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <SectionHeading title="รายงานและเอกสารสำคัญ" />
        </Reveal>

        <div className="mt-10 border-t border-line">
          {DOCS.map((d, i) => (
            <Reveal key={d.no} delay={(i % 3) as 0 | 1 | 2}>
              <a
                href="#"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-6 transition-all hover:bg-surface sm:gap-8 sm:px-4 sm:hover:px-6"
              >
                <span className="font-heading text-base text-faint">{d.no}</span>
                <div>
                  <h3 className="font-heading text-xl font-bold text-ink">{d.title}</h3>
                  <p className="mt-1 font-body text-xs text-faint">{d.meta}</p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-full border border-line text-ink transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-white">
                  <Download className="size-[18px]" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
