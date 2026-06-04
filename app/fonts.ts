import localFont from "next/font/local";

// DB Heavent — heading typeface (local, self-hosted woff2)
export const dbHeavent = localFont({
  src: [
    { path: "../public/fonts/DBHeavent-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/DBHeavent-Medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/DBHeavent-Bold.woff2", weight: "700", style: "normal" },
    { path: "../public/fonts/DBHeavent-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-heading",
  display: "swap",
});
