import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { News } from "@/lib/data";
import { Badge } from "@/components/ui/badge";

export function NewsCard({ item, priority = false }: { item: News; priority?: boolean }) {
  return (
    <Link
      href={item.href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-paper transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_30px_60px_-36px_rgba(11,16,24,0.45)]"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={priority}
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <Badge variant="ink" size="sm" className="absolute left-3 top-3 backdrop-blur">
          {item.category}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <time className="font-body text-xs font-medium text-faint">{item.date}</time>
        <h3 className="mt-2 font-heading text-[1.45rem] font-bold leading-tight text-ink transition-colors group-hover:text-ember-deep">
          {item.title}
        </h3>
        <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-muted">{item.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 font-heading text-base font-bold text-ember-deep">
          อ่านต่อ
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Link>
  );
}
