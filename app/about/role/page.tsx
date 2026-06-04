import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { TitleMark } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "บทบาทหน้าที่",
  description:
    "บทบาทและอำนาจหน้าที่ของคณะกรรมการนโยบาย ส.ส.ท. ตามมาตรา ๒๘ แห่งพระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. ๒๕๕๑",
};

const DUTIES = [
  { n: "๑", t: "กำหนดนโยบายโดยทั่วไปขององค์การ" },
  { n: "๒", t: "คุ้มครองรักษาความเป็นอิสระของคณะกรรมการบริหาร ผู้อำนวยการ และพนักงานให้ปลอดจากการแทรกแซงใด ๆ" },
  { n: "๓", t: "ให้ความเห็นชอบแผนการบริหารกิจการและแผนการจัดทำรายการขององค์การให้สอดคล้องกับวัตถุประสงค์ ตามมาตรา ๗" },
  { n: "๔", t: "ให้ความเห็นชอบงบประมาณขององค์การ" },
  { n: "๕", t: "ควบคุมการดำเนินงานของคณะกรรมการบริหารให้เป็นไปตามนโยบายของคณะกรรมการนโยบาย" },
  { n: "๖", t: "กำหนดให้มีการวิจัยเพื่อพัฒนาคุณภาพของรายการ" },
  { n: "๗", t: "กำหนดข้อบังคับด้านจริยธรรมของกรรมการบริหาร ผู้อำนวยการ ผู้บริหารขององค์การ พนักงานและลูกจ้างขององค์การ และบทลงโทษ" },
  { n: "๘", t: "กำกับดูแลเพื่อให้ความคิดเห็น ข้อเสนอแนะและคำติชม ตลอดจนข้อร้องเรียนของประชาชนต่อองค์การ ได้รับการพิจารณาอย่างเหมาะสมและรวดเร็ว" },
  { n: "๙", t: "กำหนดระเบียบกลางเกี่ยวกับการบริหารงานบุคคล การเงิน การงบประมาณและทรัพย์สิน การมอบอำนาจให้คณะกรรมการบริหารดำเนินการต่าง ๆ และการดำเนินกิจการโดยทั่วไป" },
  { n: "๑๐", t: "แต่งตั้งคณะกรรมการบริหารตามมาตรา ๒๙" },
  { n: "๑๑", t: "แต่งตั้งและถอดถอนผู้อำนวยการตามมาตรา ๓๑" },
  { n: "๑๒", t: "กำหนดค่าตอบแทนและประโยชน์ตอบแทนอื่นของผู้อำนวยการ และรองผู้อำนวยการตามมาตรา ๓๗" },
  { n: "๑๓", t: "กำหนดข้อบังคับด้านจริยธรรมของวิชาชีพเกี่ยวกับการผลิต และการเผยแพร่รายการขององค์การตามมาตรา ๔๒" },
  { n: "๑๔", t: "แต่งตั้งคณะอนุกรรมการรับและพิจารณาเรื่องร้องเรียนจากประชาชนตามมาตรา ๔๖" },
  { n: "๑๕", t: "จัดทำรายงานผลการปฏิบัติงานประจำปีเพื่อเสนอต่อคณะรัฐมนตรี สภาผู้แทนราษฎรและวุฒิสภา และเผยแพร่ต่อสาธารณชนตามมาตรา ๕๒" },
];

export default function RolePage() {
  return (
    <>
      <PageHero
        title="บทบาทหน้าที่"
        intro="อำนาจหน้าที่ของคณะกรรมการนโยบาย ตามมาตรา ๒๘ แห่งพระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. ๒๕๕๑"
        crumbs={[{ label: "รู้จักกรรมการนโยบาย", href: "/about" }, { label: "บทบาทหน้าที่" }]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal className="mb-12 flex items-center gap-3">
          <TitleMark />
          <div>
            <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
              อำนาจหน้าที่ตามมาตรา ๒๘
            </h2>
            <p className="mt-1 text-muted">คณะกรรมการนโยบายมีอำนาจหน้าที่ดังต่อไปนี้</p>
          </div>
        </Reveal>

        <ol className="grid gap-4 sm:grid-cols-2">
          {DUTIES.map((d, i) => (
            <Reveal key={d.n} delay={(i % 2) as 0 | 1} as="li">
              <div className="flex h-full items-start gap-5 rounded-2xl border border-line bg-paper p-6 transition-all duration-300 hover:border-ember/40 hover:bg-surface">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ember-tint font-heading text-2xl font-black text-ember-deep">
                  {d.n}
                </span>
                <p className="pt-1 leading-relaxed text-slate">{d.t}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        {/* note + CTA */}
        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-line bg-surface p-8 sm:flex-row sm:items-center">
          <p className="max-w-[60ch] text-sm leading-relaxed text-muted">
            อ้างอิงจากพระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย พ.ศ. ๒๕๕๑
            ซึ่งกำหนดบทบาท อำนาจ และหน้าที่ของคณะกรรมการนโยบายในการกำกับดูแลสื่อสาธารณะ
          </p>
          <Button asChild className="shrink-0">
            <Link href="/board">
              ดูรายชื่อกรรมการ <ArrowRight />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
