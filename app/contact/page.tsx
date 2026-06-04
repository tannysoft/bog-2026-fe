import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, Mail, ShieldAlert, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "ติดต่อ",
  description: "ช่องทางการติดต่อคณะกรรมการนโยบาย ส.ส.ท.",
};

const INFO = [
  {
    icon: MapPin,
    label: "ที่อยู่",
    value: "สำนักงานคณะกรรมการนโยบาย ส.ส.ท.",
    sub: "เลขที่ 145 ถนนวิภาวดีรังสิต แขวงตลาดบางเขน เขตหลักสี่ กรุงเทพฯ 10210",
  },
  { icon: Phone, label: "โทรศัพท์", value: "0 2790 2000", sub: "วันจันทร์ – ศุกร์ เวลา 08.30 – 16.30 น." },
  { icon: Mail, label: "อีเมล", value: "bog@thaipbs.or.th", sub: "ตอบกลับภายใน 3 วันทำการ" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="ติดต่อกรรมการนโยบาย"
        title="เสียงของคุณ คือทิศทางของเรา"
        intro="ติดต่อ สอบถาม หรือร่วมแสดงความคิดเห็นต่อคณะกรรมการนโยบาย เพื่อร่วมพัฒนาสื่อสาธารณะของทุกคน"
        crumbs={[{ label: "ติดต่อ" }]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-3">
          {INFO.map((item, i) => (
            <Reveal key={item.label} delay={(i % 3) as 0 | 1 | 2}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-line-strong">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface-2 text-ember-deep">
                  <item.icon className="size-5" strokeWidth={1.8} />
                </span>
                <div>
                  <span className="font-body text-xs font-semibold uppercase text-faint">
                    {item.label}
                  </span>
                  <p className="mt-1 font-heading text-xl font-bold text-ink">{item.value}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.sub}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Map + complaint CTA */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <div className="grain relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink lg:aspect-auto lg:h-full">
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: "radial-gradient(80% 100% at 30% 0%, rgba(255,81,0,0.18), transparent 60%)" }}
              />
              <div className="relative px-6 py-12 text-center">
                <MapPin className="mx-auto size-8 text-ember-soft" />
                <p className="mt-2 font-heading text-xl font-bold text-white">อาคารสำนักงานใหญ่ Thai PBS</p>
                <p className="text-sm text-[#9aa6b8]">ถนนวิภาวดีรังสิต หลักสี่ กรุงเทพฯ</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-ember/30 bg-ember-tint p-8">
              <div>
                <span className="flex size-12 items-center justify-center rounded-xl bg-white text-ember-deep">
                  <ShieldAlert className="size-6" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-bold text-ink">ร้องเรียนด้านจริยธรรม</h2>
                <p className="mt-2 leading-relaxed text-slate">
                  พบการดำเนินงานที่อาจขัดต่อจริยธรรมวิชาชีพ ว่าด้วยการผลิตและแพร่ภาพรายการ?
                  แจ้งเรื่องได้โดยตรง ข้อมูลของท่านจะถูกเก็บเป็นความลับ
                </p>
              </div>
              <Button asChild size="lg">
                <Link href="/complaint">
                  แจ้งเรื่องร้องเรียน <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
