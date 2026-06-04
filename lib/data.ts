// =========================================================================
// BOG · Thai PBS — content (เนื้อหาจริงอ้างอิงจากเว็บไซต์เดิม bog.thaipbs.or.th)
// (กรรมการนโยบาย → ดู lib/members.ts)
// =========================================================================

export const SITE = {
  name: "คณะกรรมการนโยบาย ส.ส.ท.",
  nameEn: "Board of Governors",
  org: "องค์การกระจายเสียงและแพร่ภาพสาธารณะแห่งประเทศไทย",
  tagline: "สื่อสาธารณะของทุกคน",
};

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href: string; children?: NavChild[] };

export const NAV: NavItem[] = [
  { label: "ความเคลื่อนไหว", href: "/news" },
  {
    label: "รู้จักกรรมการนโยบาย",
    href: "/about",
    children: [
      { label: "ประวัติและเป้าหมาย", href: "/about" },
      { label: "บทบาทหน้าที่", href: "/about/role" },
      { label: "รายชื่อกรรมการ", href: "/board" },
    ],
  },
  { label: "ภารกิจหลัก", href: "/missions" },
  {
    label: "ติดต่อ",
    href: "/contact",
    children: [
      { label: "ติดต่อเรา", href: "/contact" },
      { label: "ร้องเรียนจริยธรรม", href: "/complaint" },
    ],
  },
];

export type News = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  dateISO: string;
  category: string;
  image: string;
  href: string;
};

// ข่าวจริงจากเว็บไซต์เดิม + ภาพ thumbnail จริง (เฉพาะข่าวกิจกรรม/ธรรมาภิบาล)
export const NEWS: News[] = [
  {
    id: "5161",
    title: "ผลงานของคณะกรรมการนโยบายในรอบปี (ตุลาคม 2567 – 2568)",
    excerpt:
      "สรุปผลการดำเนินงานและบทบาทการกำกับดูแลของคณะกรรมการนโยบายตลอดรอบปีที่ผ่านมา ทั้งด้านนโยบาย การเงิน และการมีส่วนร่วมของสาธารณะ",
    date: "15 ตุลาคม 2568",
    dateISO: "2025-10-15",
    category: "รายงานประจำปี",
    image: "/news/annual-report.jpg",
    href: "/news/5161",
  },
  {
    id: "5065",
    title: "น้ำหนึ่งใจเดียวกัน จากคณะกรรมการนโยบาย ส.ส.ท.",
    excerpt:
      "สารแสดงความห่วงใยและกำลังใจจากคณะกรรมการนโยบาย ต่อพี่น้องประชาชนผู้ประสบภัย ตอกย้ำบทบาทสื่อสาธารณะที่อยู่เคียงข้างสังคม",
    date: "2 ธันวาคม 2567",
    dateISO: "2024-12-02",
    category: "สาร",
    image: "/news/unity.jpg",
    href: "/news/5065",
  },
  {
    id: "5005",
    title: "เวทีแลกเปลี่ยนความคิดเห็นเพื่อยกระดับคุณภาพชีวิตคนพิการ",
    excerpt:
      "เปิดพื้นที่การมีส่วนร่วม รับฟังความคิดเห็นเพื่อพัฒนาสื่อสาธารณะที่เข้าถึงได้ และยกระดับคุณภาพชีวิตคนพิการอย่างเท่าเทียม",
    date: "20 สิงหาคม 2567",
    dateISO: "2024-08-20",
    category: "เวทีสาธารณะ",
    image: "/news/forum.jpg",
    href: "/news/5005",
  },
  {
    id: "4944",
    title: "ราชกิจจาฯ เผยแพร่ประกาศ “แต่งตั้ง 6 กรรมการนโยบายไทยพีบีเอส”",
    excerpt:
      "ราชกิจจานุเบกษาเผยแพร่ประกาศสำนักนายกรัฐมนตรี เรื่องการแต่งตั้งกรรมการนโยบาย ส.ส.ท. จำนวน 6 คน อย่างเป็นทางการ",
    date: "10 ตุลาคม 2567",
    dateISO: "2024-10-10",
    category: "ประกาศ",
    image: "/news/pmo-announce.jpg",
    href: "/news/4944",
  },
  {
    id: "4928",
    title: "คณะกรรมการนโยบายส่งมอบความสำเร็จและชี้ปัญหาของไทยพีบีเอส",
    excerpt:
      "คณะกรรมการนโยบายชุดที่ผ่านมาสรุปผลงาน ส่งมอบความสำเร็จ พร้อมชี้ประเด็นท้าทายและข้อเสนอแนะเพื่อการพัฒนาองค์การต่อไป",
    date: "20 กันยายน 2567",
    dateISO: "2024-09-20",
    category: "ภารกิจ",
    image: "/news/handover.jpg",
    href: "/news/4928",
  },
  {
    id: "4908",
    title: "คณะกรรมการนโยบายเดินหน้าบูรณาการกำกับดูแลเชิงรุก เพื่อเสริมประสิทธิภาพการทำงาน",
    excerpt:
      "วางแนวทางการกำกับดูแลเชิงรุกแบบบูรณาการ เพื่อเสริมประสิทธิภาพ ความโปร่งใส และความคุ้มค่าในการดำเนินงานขององค์การ",
    date: "5 กันยายน 2567",
    dateISO: "2024-09-05",
    category: "ภารกิจ",
    image: "/news/integrate.jpg",
    href: "/news/4908",
  },
];

export const PILLARS = [
  { no: "01", title: "กำหนดนโยบายและทิศทาง", desc: "วางนโยบายระดับองค์การ อนุมัติแผนยุทธศาสตร์ และกำกับให้การดำเนินงานสอดคล้องกับเจตนารมณ์ของสื่อสาธารณะ" },
  { no: "02", title: "กำกับดูแลและตรวจสอบ", desc: "กำกับการบริหาร การเงิน และการใช้งบประมาณให้โปร่งใส คุ้มค่า พร้อมรายงานต่อสาธารณะอย่างสม่ำเสมอ" },
  { no: "03", title: "คุ้มครองความเป็นอิสระ", desc: "ปกป้องเสรีภาพและความเป็นอิสระของกองบรรณาธิการ ให้ปลอดจากการแทรกแซงทางการเมืองและธุรกิจ" },
  { no: "04", title: "เชื่อมโยงประชาชน", desc: "ส่งเสริมการมีส่วนร่วม รับฟังความคิดเห็น และเปิดช่องทางการตรวจสอบจากสภาผู้ชมผู้ฟังและสาธารณะ" },
];

export const DOCS = [
  { no: "01", title: "รายงานผลการปฏิบัติงานประจำปี 2568", meta: "PDF · 4.2 MB · 68 หน้า", type: "รายงานประจำปี" },
  { no: "02", title: "มติการประชุมคณะกรรมการนโยบาย ครั้งที่ 5/2569", meta: "PDF · 1.1 MB · 12 หน้า", type: "มติที่ประชุม" },
  { no: "03", title: "แผนยุทธศาสตร์องค์การ ส.ส.ท. พ.ศ. 2566 – 2570", meta: "PDF · 3.4 MB · 40 หน้า", type: "แผนยุทธศาสตร์" },
  { no: "04", title: "พระราชบัญญัติองค์การกระจายเสียงและแพร่ภาพสาธารณะ พ.ศ. 2551", meta: "PDF · 2.6 MB · 24 หน้า", type: "กฎหมาย" },
];

export const STATS = [
  { n: "9", label: "กรรมการนโยบาย" },
  { n: "2551", label: "ปีที่ก่อตั้งตาม พ.ร.บ." },
  { n: "3 ด้าน", label: "สาขาความเชี่ยวชาญ" },
  { n: "4 ปี", label: "วาระการดำรงตำแหน่ง" },
];

export type Social = { name: string; href: string; icon: "facebook" | "youtube" | "x" | "instagram" | "line" | "tiktok" };

export const SOCIALS: Social[] = [
  { name: "Facebook", href: "https://www.facebook.com/ThaiPBS", icon: "facebook" },
  { name: "YouTube", href: "https://www.youtube.com/thaipbs", icon: "youtube" },
  { name: "X", href: "https://x.com/ThaiPBS", icon: "x" },
  { name: "Instagram", href: "https://www.instagram.com/thaipbs", icon: "instagram" },
  { name: "TikTok", href: "https://www.tiktok.com/@thaipbs", icon: "tiktok" },
  { name: "LINE", href: "https://page.line.me/thaipbs", icon: "line" },
];
