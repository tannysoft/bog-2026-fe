import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { NewsCard } from "@/components/site/news-card";
import { Reveal } from "@/components/site/reveal";
import { NEWS } from "@/lib/data";

export const metadata: Metadata = {
  title: "ความเคลื่อนไหว",
  description: "ข่าวสาร ประกาศ และกิจกรรมล่าสุดจากคณะกรรมการนโยบาย ส.ส.ท.",
};

const CATEGORIES = ["ทั้งหมด", "ประกาศสำคัญ", "การสรรหา", "รายงานประจำปี", "เวทีสาธารณะ", "ภารกิจ"];

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="ความเคลื่อนไหว"
        title="ข่าวสารและกิจกรรม"
        intro="ติดตามข่าวสาร ประกาศ มติที่ประชุม และกิจกรรมล่าสุดจากคณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย"
        crumbs={[{ label: "ความเคลื่อนไหว" }]}
      />

      <section className="mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-20">
        {/* Category filter (visual) */}
        <Reveal className="mb-10 flex flex-wrap gap-2">
          {CATEGORIES.map((c, i) => (
            <button
              key={c}
              className={
                i === 0
                  ? "rounded-full bg-ink px-5 py-2 text-sm font-medium text-white"
                  : "rounded-full border border-line px-5 py-2 text-sm font-medium text-muted transition hover:border-ember hover:text-ember-deep"
              }
            >
              {c}
            </button>
          ))}
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS.map((n, i) => (
            <Reveal key={n.id} delay={(i % 3) as 0 | 1 | 2}>
              <NewsCard item={n} priority={i < 3} />
            </Reveal>
          ))}
        </div>

        {/* Pagination (visual) */}
        <Reveal className="mt-14 flex items-center justify-center gap-2">
          <button className="flex size-11 items-center justify-center rounded-full bg-ember text-sm font-semibold text-white">
            1
          </button>
          {[2, 3].map((p) => (
            <button
              key={p}
              className="flex size-11 items-center justify-center rounded-full border border-line text-sm font-medium text-muted transition hover:border-ink hover:text-ink"
            >
              {p}
            </button>
          ))}
          <span className="px-2 text-faint">…</span>
        </Reveal>
      </section>
    </>
  );
}
