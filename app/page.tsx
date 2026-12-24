import type { Metadata } from "next";
import { DocumentLink } from "@/components/harn-tee/document-link";
import { siteUrl, splitMealGuidePath } from "@/lib/harn-tee/site-url";
import { HarnTeeApp } from "./harn-tee-client";

export const metadata: Metadata = {
  title: "หารบิลออนไลน์ แบ่งค่าอาหารตามรายการ | หารที",
  description: "แบ่งค่าอาหารตามรายการ เลือกคนหารแต่ละอย่าง คำนวณ VAT และค่าบริการ สแกนใบเสร็จหรือกรอกเอง แล้วแชร์สรุปให้เพื่อนได้โดยไม่ต้องสมัคร",
  alternates: { canonical: siteUrl },
  verification: { google: "bbeFDV_lRUB6k1igEQPBjMfM1uYCQApQEEnXmBsln2c" },
};

export default function Home() {
  return (
    <HarnTeeApp homeGuide={
      <section aria-labelledby="split-guide" className="mt-8 rounded-2xl border border-[#dfe8df] bg-white/85 p-5 text-[#4d665b] sm:p-6">
        <h2 id="split-guide" className="font-display text-xl font-semibold text-[#173f35]">หารค่าอาหารตามรายการ</h2>
        <p className="mt-2 leading-7">
          ใส่ชื่อเพื่อน แล้วกรอกราคาเองหรือสแกนใบเสร็จจากรูป เลือกคนหารในแต่ละรายการ เช่น ค่าอาหารหารทั้งโต๊ะ ส่วนค่าเครื่องดื่มหารเฉพาะคนที่สั่ง
        </p>
        <p className="mt-2 leading-7">
          ใส่ VAT และค่าบริการตามใบเสร็จเพื่อคำนวณยอดต่อคน แล้วแชร์ลิงก์ให้เพื่อนตรวจรายละเอียดได้โดยไม่ต้องสมัครสมาชิก
        </p>
        <DocumentLink href={splitMealGuidePath} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#185c74] underline underline-offset-4">
          วิธีหารค่าอาหารไม่เท่ากัน พร้อมบิลให้ลอง
        </DocumentLink>
      </section>
    } />
  );
}
