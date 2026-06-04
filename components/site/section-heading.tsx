import { cn } from "@/lib/utils";

/** แถบส้มด้านซ้ายของหัวข้อ — สูงเท่าความสูงของตัวอักษร Title (ยืดตาม flex) */
export function TitleMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 6 35"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      preserveAspectRatio="none"
      className={cn("w-[6px] shrink-0 self-stretch", className)}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M0 4C3.31362 4.00013 5.99982 7.42742 5.99982 11.6552V31C2.74033 31 0.0879014 27.6839 0.00196618 23.5517H0V4Z"
        fill="#FF7014"
      />
      <path
        d="M6 11.6552C6 7.42734 3.31371 4 0 4V23.5517H0.00214901C0.0104842 23.9525 0.0429655 24.3456 0.0978031 24.7288C1.14663 20.4466 3.24118 16.7536 6 14.1366V11.6552Z"
        fill="#ED5224"
      />
    </svg>
  );
}

export function SectionHeading({
  title,
  align = "left",
  invert = false,
  className,
}: {
  title: React.ReactNode;
  align?: "left" | "center";
  invert?: boolean;
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", className)}>
      <div className={cn("flex gap-3", align === "center" && "justify-center")}>
        <TitleMark />
        <h2 className={cn("display-3", invert ? "text-white" : "text-ink")}>{title}</h2>
      </div>
    </div>
  );
}
