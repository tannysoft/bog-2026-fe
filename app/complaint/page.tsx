import type { Metadata } from "next";
import { ShieldAlert, FileSearch, Gavel, MailCheck } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { ComplaintForm } from "@/components/site/complaint-form";

export const metadata: Metadata = {
  title: "รับเรื่องร้องเรียนจริยธรรม",
  description:
    "แบบฟอร์มรับเรื่องร้องเรียนการละเมิดจริยธรรมวิชาชีพ ว่าด้วยการผลิตและแพร่ภาพรายการ ของ ส.ส.ท.",
};

const STEPS = [
  { icon: MailCheck, title: "รับเรื่อง", desc: "ระบบบันทึกเรื่องร้องเรียนและออกเลขรับเรื่องโดยอัตโนมัติ" },
  { icon: FileSearch, title: "ตรวจสอบข้อเท็จจริง", desc: "เจ้าหน้าที่รวบรวมข้อมูลและตรวจสอบข้อเท็จจริงที่เกี่ยวข้อง" },
  { icon: Gavel, title: "พิจารณา", desc: "คณะกรรมการที่เกี่ยวข้องพิจารณาตามหลักเกณฑ์ด้านจริยธรรมวิชาชีพ" },
  { icon: ShieldAlert, title: "แจ้งผล", desc: "แจ้งผลการพิจารณากลับไปยังผู้ร้องตามช่องทางที่ระบุไว้" },
];

export default function ComplaintPage() {
  return (
    <>
      <PageHero
        eyebrow="รับเรื่องร้องเรียนจริยธรรม"
        title="แบบฟอร์มรับเรื่องร้องเรียน"
        intro="ส.ส.ท. เปิดรับแจ้งเรื่องร้องเรียนจากประชาชน กรณีพบประเด็นที่อาจผิดจริยธรรมวิชาชีพว่าด้วยการผลิตและแพร่ภาพรายการ โดยข้อมูลของท่านจะถูกเก็บเป็นความลับ"
        crumbs={[{ label: "ติดต่อ", href: "/contact" }, { label: "ร้องเรียนจริยธรรม" }]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[300px_1fr]">
          {/* Process steps */}
          <Reveal className="lg:sticky lg:top-24 lg:self-start">
            <h2 className="font-heading text-2xl font-bold text-ink">ขั้นตอนการรับและพิจารณา</h2>
            <ol className="relative mt-7 space-y-7 before:absolute before:bottom-3 before:left-[19px] before:top-3 before:w-0.5 before:bg-line">
              {STEPS.map((s, i) => (
                <li key={s.title} className="relative flex gap-4">
                  <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full bg-ember text-white">
                    <s.icon className="size-5" />
                  </span>
                  <div className="pt-1">
                    <span className="font-body text-xs font-semibold uppercase text-faint">
                      ขั้นที่ {i + 1}
                    </span>
                    <h3 className="font-heading text-lg font-bold text-ink">{s.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          {/* Form */}
          <Reveal delay={1}>
            <ComplaintForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
