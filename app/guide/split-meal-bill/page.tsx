import type { Metadata } from "next";
import { DocumentLink } from "@/components/harn-tee/document-link";
import { siteUrl, splitMealGuidePath } from "@/lib/harn-tee/site-url";
import { SplitMealDemo } from "./split-meal-demo";

export const metadata: Metadata = {
  title: "หารค่าอาหารไม่เท่ากัน วิธีแบ่งบิลตามรายการ | หารที",
  description: "ลองแบ่งบิลค่าอาหาร 4 คนเมื่อสั่งไม่เหมือนกัน เลือกคนหารในแต่ละเมนู แล้วดูยอดที่แต่ละคนต้องจ่ายทันทีจากบิลตัวอย่างของหารที",
  alternates: { canonical: new URL(splitMealGuidePath, siteUrl).href },
};

export default function SplitMealGuide() {
  return (
    <main className="harn-bill-entry min-h-screen px-4 pb-14 pt-6 text-[#1c4036] sm:px-6 sm:pt-9">
      <article className="mx-auto max-w-5xl">
        <header className="mb-6 sm:mb-8">
          <DocumentLink href="/" className="inline-flex min-h-11 items-center gap-2 font-display text-xl font-semibold">
            หารที <span className="text-sm font-medium text-[#526f65]">harn-tee</span>
          </DocumentLink>
          <h1 className="mt-5 max-w-3xl font-display text-[clamp(2rem,6vw,3.7rem)] font-semibold leading-tight tracking-tight">
            หารค่าอาหารไม่เท่ากัน
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#405c53] sm:text-lg">
            ถ้าคนในโต๊ะสั่งไม่เหมือนกัน ให้แยกค่าอาหารเป็นทีละรายการ แล้วหารเฉพาะกับคนที่กินหรือร่วมจ่ายเมนูนั้น
          </p>
        </header>

        <SplitMealDemo />

        <section aria-labelledby="meal-example-method" className="mt-9 max-w-3xl space-y-4">
          <h2 id="meal-example-method" className="font-display text-2xl font-semibold">วิธีคิดจากตัวอย่างตั้งต้น</h2>
          <ol className="list-decimal space-y-2 pl-6 leading-7 text-[#405c53]">
            <li>อาหารจานกลาง 600 บาท หาร 4 คน คนละ 150 บาท</li>
            <li>เครื่องดื่ม 300 บาท หาร 3 คน คนละ 100 บาท</li>
            <li>คนที่ดื่มจ่ายคนละ 250 บาท ส่วนคนที่ไม่ได้ดื่มจ่าย 150 บาท</li>
          </ol>
          <p className="leading-7 text-[#405c53]">
            ถ้าใบเสร็จมี VAT หรือค่าบริการ ให้ใส่อัตราตามบิลตอนสร้างบิลจริง หารทีอาจปัดยอดขึ้นเป็นสตางค์เมื่อหารไม่ลงตัว
          </p>
          <DocumentLink href="/" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#2f7256] px-5 py-2.5 font-semibold text-white hover:bg-[#265d48] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7256]">
            เริ่มหารบิลของคุณ
          </DocumentLink>
        </section>
      </article>
    </main>
  );
}
