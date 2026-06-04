import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Share2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { NewsCard } from "@/components/site/news-card";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { NEWS } from "@/lib/data";

export function generateStaticParams() {
  return NEWS.map((n) => ({ id: n.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = NEWS.find((n) => n.id === id);
  return { title: item?.title ?? "ข่าวสาร", description: item?.excerpt };
}

export default async function NewsDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = NEWS.find((n) => n.id === id);
  if (!item) notFound();

  const related = NEWS.filter((n) => n.id !== id).slice(0, 3);

  return (
    <article>
      {/* Hero */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[980px] px-5 pb-10 pt-12 sm:px-8 sm:pt-16">
          <Reveal>
            <Badge variant="ember">{item.category}</Badge>
            <h1 className="display-3 mt-4 text-ink">{item.title}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm text-muted">
              <span className="inline-flex items-center gap-2">
                <Calendar className="size-4 text-ember-deep" /> {item.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Share2 className="size-4 text-ember-deep" /> แบ่งปัน
              </span>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Cover */}
      <div className="mx-auto max-w-[980px] px-5 sm:px-8">
        <Reveal className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-2xl border border-line sm:mt-8">
          <Image
            src={item.image}
            alt={item.title}
            fill
            priority
            sizes="(max-width: 980px) 100vw, 980px"
            className="object-cover"
          />
        </Reveal>
      </div>

      {/* Body */}
      <div className="mx-auto max-w-[720px] px-5 py-12 sm:px-8 sm:py-16">
        <Reveal className="space-y-5 text-[1.05rem] leading-[1.85] text-slate">
          <p className="text-xl font-medium text-ink">{item.excerpt}</p>
          <p>
            คณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.)
            ยึดมั่นในหลักความโปร่งใส ธรรมาภิบาล และการมีส่วนร่วมของประชาชน
            ในทุกขั้นตอนของการกำหนดนโยบายและการกำกับดูแลองค์การ
            เพื่อให้สื่อสาธารณะเป็นของประชาชนอย่างแท้จริง
          </p>
          <p>
            ทั้งนี้ คณะกรรมการนโยบายได้เปิดเผยข้อมูลการดำเนินงาน มติที่ประชุม
            และรายงานต่าง ๆ ต่อสาธารณะอย่างสม่ำเสมอ พร้อมเปิดช่องทางให้ประชาชนสามารถ
            ติดตาม ตรวจสอบ และแสดงความคิดเห็นได้อย่างทั่วถึง
            อันเป็นการสะท้อนเจตนารมณ์ของการเป็นสื่อสาธารณะที่ตรวจสอบได้
          </p>
          <blockquote className="border-l-4 border-ember bg-surface py-4 pl-6 pr-4 font-heading text-2xl font-bold leading-snug text-ink">
            “สื่อสาธารณะที่ดี คือสื่อที่ประชาชนไว้วางใจ ตรวจสอบได้ และเป็นของทุกคน”
          </blockquote>
          <p>
            ผู้สนใจสามารถติดตามรายละเอียดเพิ่มเติม รวมถึงเอกสารและประกาศที่เกี่ยวข้อง
            ได้ที่เว็บไซต์ของคณะกรรมการนโยบาย หรือสอบถามผ่านช่องทางการติดต่อที่ระบุไว้
          </p>
        </Reveal>

        <Reveal className="mt-10">
          <Button asChild variant="outline">
            <Link href="/news">
              <ArrowLeft /> ดูข่าวอื่น ๆ
            </Link>
          </Button>
        </Reveal>
      </div>

      {/* Related */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <SectionHeading title="เรื่องที่เกี่ยวข้อง" />
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {related.map((n, i) => (
              <Reveal key={n.id} delay={(i % 3) as 0 | 1 | 2}>
                <NewsCard item={n} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
