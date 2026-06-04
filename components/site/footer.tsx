import Link from "next/link";
import Image from "next/image";
import { SOCIALS } from "@/lib/data";
import { SocialIcon } from "./social-icons";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-[#8b97a8]">
      <div className="grain pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-[1280px] px-5 pt-16 sm:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          <div>
            <Image
              src="/brand/thaipbs-logo.svg"
              alt="Thai PBS"
              width={132}
              height={35}
              className="mb-5 h-9 w-auto"
            />
            <p className="max-w-[34ch] text-sm leading-relaxed text-[#7d8a9c]">
              คณะกรรมการนโยบาย องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย (ส.ส.ท.) — สื่อสาธารณะที่เป็นอิสระ
              โปร่งใส และเป็นของทุกคน
            </p>
          </div>

          <FooterCol title="เกี่ยวกับ">
            <FooterLink href="/about">ประวัติและเป้าหมาย</FooterLink>
            <FooterLink href="/about/role">บทบาทหน้าที่</FooterLink>
            <FooterLink href="/board">รายชื่อกรรมการ</FooterLink>
            <FooterLink href="/missions">ภารกิจหลัก</FooterLink>
          </FooterCol>

          <FooterCol title="การมีส่วนร่วม">
            <FooterLink href="/news">ความเคลื่อนไหว</FooterLink>
            <FooterLink href="/complaint">ร้องเรียนจริยธรรม</FooterLink>
            <FooterLink href="/contact">ติดต่อเรา</FooterLink>
          </FooterCol>

          <FooterCol title="ติดตามเรา">
            <div className="flex flex-wrap gap-2.5">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  aria-label={s.name}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 text-[#a7b2c2] transition-all hover:-translate-y-0.5 hover:border-ember hover:bg-ember hover:text-white"
                >
                  <SocialIcon icon={s.icon} className="size-[18px]" />
                </a>
              ))}
            </div>
          </FooterCol>
        </div>

        <div className="flex flex-col gap-4 py-7 text-xs text-[#6b7889] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2569 คณะกรรมการนโยบาย ส.ส.ท. · Thai PBS Board of Governors</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/contact" className="transition hover:text-ember-soft">
              นโยบายความเป็นส่วนตัว
            </Link>
            <Link href="/contact" className="transition hover:text-ember-soft">
              นโยบายคุกกี้
            </Link>
            <a
              href="https://www.thaipbs.or.th/"
              target="_blank"
              rel="noopener"
              className="transition hover:text-ember-soft"
            >
              thaipbs.or.th
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="mb-4 font-body text-xs font-semibold uppercase text-[#aeb9c8]">
        {title}
      </h4>
      <div className="flex flex-col gap-1">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="py-1.5 text-sm text-[#8b97a8] transition-all hover:translate-x-1 hover:text-ember-soft"
    >
      {children}
    </Link>
  );
}
