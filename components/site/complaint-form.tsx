"use client";

import { useState } from "react";
import { Send, Check, FileText, UserRound, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const OCCUPATIONS = [
  "นักเรียน/นักศึกษา",
  "ข้าราชการ/พนักงานรัฐหรือองค์กรของรัฐ",
  "พนักงานเอกชน",
  "อาชีพอิสระ",
  "เจ้าของกิจการ",
  "อื่นๆ (โปรดระบุ)",
];

const PROVINCES = [
  "กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท",
  "ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช",
  "นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี",
  "พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม",
  "มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ร้อยเอ็ด","ระนอง","ระยอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ",
  "สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี",
  "สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี",
];

const inputCls =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.95rem] text-ink outline-none transition placeholder:text-faint focus:border-ember focus:ring-2 focus:ring-ember/15";

export function ComplaintForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="rounded-2xl border border-line bg-white p-10 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-ember-tint text-ember-deep">
          <Check className="size-8" />
        </span>
        <h3 className="mt-5 font-heading text-3xl font-bold text-ink">ส่งเรื่องร้องเรียนสำเร็จ</h3>
        <p className="mx-auto mt-3 max-w-[46ch] leading-relaxed text-muted">
          ระบบได้รับเรื่องร้องเรียนของท่านเรียบร้อยแล้ว เจ้าหน้าที่จะพิจารณาและติดต่อกลับตามช่องทางที่ท่านให้ไว้
          ขอบคุณที่ร่วมเป็นส่วนหนึ่งในการพัฒนาสื่อสาธารณะ
        </p>
        <Button className="mt-7" variant="outline" onClick={() => setSent(false)}>
          ส่งเรื่องใหม่
        </Button>
      </div>
    );
  }

  return (
    <form
      className="space-y-8"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      {/* Section 1 — เรื่องร้องเรียน */}
      <fieldset className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <legend className="flex items-center gap-2.5 px-2 font-heading text-xl font-bold text-ink">
          <FileText className="size-5 text-ember-deep" /> เรื่องร้องเรียน
        </legend>
        <div className="mt-4 space-y-5">
          <Field label="เรื่อง" required>
            <input className={inputCls} placeholder="ระบุหัวข้อเรื่องที่ต้องการร้องเรียน" required />
          </Field>
          <Field label="รายละเอียด" required>
            <textarea rows={5} className={cn(inputCls, "resize-y")} placeholder="โปรดอธิบายรายละเอียดของเรื่องร้องเรียน" required />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="วันที่ออกอากาศ หรือเผยแพร่">
              <input className={inputCls} placeholder="ระบุเวลา และวันที่" />
            </Field>
            <Field label="เอกสารประกอบ">
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-line-strong bg-surface px-4 py-3 text-sm text-muted transition hover:border-ember hover:text-ember-deep">
                <Paperclip className="size-4" /> แนบไฟล์ (ไม่บังคับ)
                <input type="file" className="hidden" />
              </label>
            </Field>
          </div>
        </div>
      </fieldset>

      {/* Section 2 — ข้อมูลผู้แจ้ง */}
      <fieldset className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <legend className="flex items-center gap-2.5 px-2 font-heading text-xl font-bold text-ink">
          <UserRound className="size-5 text-ember-deep" /> ข้อมูลผู้แจ้งเรื่องร้องเรียน
        </legend>
        <div className="mt-4 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="ชื่อ"><input className={inputCls} placeholder="ชื่อ" /></Field>
            <Field label="นามสกุล"><input className={inputCls} placeholder="นามสกุล" /></Field>
          </div>
          <Field label="อาชีพ">
            <Select name="occupation">
              <SelectTrigger>
                <SelectValue placeholder="-----เลือก-----" />
              </SelectTrigger>
              <SelectContent>
                {OCCUPATIONS.map((o) => (
                  <SelectItem key={o} value={o}>{o}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="ที่อยู่"><input className={inputCls} placeholder="บ้านเลขที่ ถนน ซอย" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="ตำบล/แขวง"><input className={inputCls} placeholder="ตำบล/แขวง" /></Field>
            <Field label="อำเภอ/เขต"><input className={inputCls} placeholder="อำเภอ/เขต" /></Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="จังหวัด">
              <Select name="province">
                <SelectTrigger>
                  <SelectValue placeholder="กรุณาเลือกจังหวัด" />
                </SelectTrigger>
                <SelectContent>
                  {PROVINCES.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field label="รหัสไปรษณีย์"><input className={inputCls} placeholder="XXXXX" inputMode="numeric" /></Field>
          </div>
          <Field label="อีเมล"><input type="email" className={inputCls} placeholder="myemail@mail.com" /></Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="โทรศัพท์บ้าน"><input type="tel" className={inputCls} placeholder="0XXXXXXXXX" /></Field>
            <Field label="โทรศัพท์มือถือ"><input type="tel" className={inputCls} placeholder="0XXXXXXXXX" /></Field>
          </div>
          <label className="flex items-center gap-3 text-sm text-slate">
            <input type="checkbox" className="size-4 accent-[#ff5100]" />
            ไม่ประสงค์เปิดเผยชื่อต่อสาธารณะ
          </label>
        </div>
      </fieldset>

      <div className="flex items-center justify-end gap-3">
        <Button type="reset" variant="ghost">ล้างข้อมูล</Button>
        <Button type="submit" size="lg">
          ส่งเรื่องร้องเรียน <Send />
        </Button>
      </div>
    </form>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate">
        {label} {required && <span className="text-ember">*</span>}
      </span>
      {children}
    </label>
  );
}
