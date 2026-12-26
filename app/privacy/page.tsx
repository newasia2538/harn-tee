import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ChevronDown, Clock, Cookie, Link2, List, ListChecks, ReceiptText, type LucideIcon } from "lucide-react";
import { DocumentLink } from "@/components/harn-tee/document-link";
import { privacyPath, siteUrl } from "@/lib/harn-tee/site-url";

export const metadata: Metadata = {
  title: "ประกาศความเป็นส่วนตัว | harn-tee",
  description: "ดูว่า harn-tee ใช้ข้อมูลอะไร ใครเห็นบิลได้ บิลหมดอายุเมื่อไร และเว็บจำอะไรไว้ในเครื่องของคุณ",
  alternates: { canonical: new URL(privacyPath, siteUrl).href },
};

function PrivacySection({ title, icon: Icon, children, open }: {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details open={open} suppressHydrationWarning className="group rounded-xl border border-border bg-card">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2.5 rounded-xl px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
        <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
        <span className="min-w-0 flex-1">{title}</span>
        <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary group-open:rotate-180" />
      </summary>
      <div className="space-y-2 px-4 pb-4 leading-7 text-[#40596c] sm:pl-[2.875rem]">
        {children}
      </div>
    </details>
  );
}

export default function PrivacyPage() {
  return (
    <main className="text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-6">
          <DocumentLink href="/" className="inline-flex min-h-11 items-center gap-2.5 font-display text-xl font-semibold">
            <span className="grid size-9 place-items-center rounded-xl bg-secondary text-primary">
              <ReceiptText aria-hidden="true" className="size-5" />
            </span>
            harn-tee
          </DocumentLink>
          <DocumentLink href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">
            กลับหน้าสร้างบิล
          </DocumentLink>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <header className="mb-6">
          <h1 className="font-display text-[clamp(1.65rem,5vw,2.5rem)] leading-snug font-semibold">
            ประกาศความเป็นส่วนตัว
          </h1>
          <p className="mt-3 leading-7 text-[#40596c]">
            harn-tee ใช้ชื่อและรายการที่คุณกรอกเพื่อคำนวณว่าใครต้องจ่ายเท่าไร คุณใช้ชื่อเล่นได้ และเลือกเองว่าจะแชร์บิลให้ใคร
          </p>
        </header>

        <div className="space-y-2.5">
          <PrivacySection title="ใครเห็นบิลของฉันได้บ้าง?" icon={Link2} open>
            <p>
              ใครก็ตามที่มีลิงก์แชร์เปิดดูบิลได้ รวมถึงคนที่ได้รับลิงก์ส่งต่อ
              คนที่เปิดลิงก์ยังกด «ฉันจ่ายแล้ว» หรือเปลี่ยนสถานะกลับเป็น «ยังไม่จ่าย» ในบิลได้
            </p>
            <p>
              ถ้าคุณเปิดให้เห็นข้อมูลรับเงิน คนที่มีลิงก์แชร์จะดูและคัดลอกเลขบัญชีหรือเลขพร้อมเพย์ได้
              รวมถึงเปิดดู QR รับเงินที่คุณอัปโหลด
            </p>
            <p>คนที่มีลิงก์แก้ไขเปลี่ยนข้อมูลในบิลได้ เก็บลิงก์นี้ไว้กับคนที่คุณไว้ใจ</p>
          </PrivacySection>

          <PrivacySection title="harn-tee เก็บข้อมูลอะไรบ้าง?" icon={List}>
            <p>
              เราเก็บชื่อหรือชื่อเล่น รายการและราคา และข้อมูลว่าใครจ่ายแล้ว เพื่อคำนวณยอดของแต่ละคน
              ถ้าคุณเพิ่มเลขบัญชี พร้อมเพย์ หรือ QR รับเงิน เราจะบันทึกไว้กับบิลเพื่อให้ผู้ร่วมจ่ายโอนได้
            </p>
            <p>เมื่อสแกนใบเสร็จ harn-tee อ่านรูปบนเครื่องของคุณและบันทึกเฉพาะรายการที่คุณเลือกเพิ่มลงในบิล</p>
          </PrivacySection>

          <PrivacySection title="ต้องกรอกอะไรเพื่อสร้างบิล?" icon={ListChecks}>
            <p>กรอกชื่อหรือชื่อเล่นของผู้ร่วมบิลอย่างน้อย 1 คน ชื่อผู้ร่วมบิลต้องไม่ซ้ำกัน ส่วนชื่อบิลใส่หรือไม่ก็ได้</p>
            <p>
              ก่อนสร้างลิงก์แชร์ ต้องมีอย่างน้อย 1 รายการ แต่ละรายการต้องมีชื่อ ราคา และคนร่วมจ่ายอย่างน้อย 1 คน
            </p>
            <p>ใส่ช่องทางรับเงินอย่างน้อย 1 ช่องทาง โดยเลือกบัญชีธนาคาร พร้อมเพย์ หรือ QR รับเงิน</p>
          </PrivacySection>

          <PrivacySection title="บิลหมดอายุเมื่อไร ลบเองได้ไหม?" icon={Clock}>
            <p>บิลทั่วไปหมดอายุ 30 วันหลังแก้ไขล่าสุด เมื่อทุกคนจ่ายครบ บิลจะหมดอายุใน 7 วัน</p>
            <p>
              ลบบิลที่คุณสร้างได้จากหน้า{" "}
              <DocumentLink href="/history" className="font-semibold text-primary underline underline-offset-4">
                บิลของฉัน
              </DocumentLink>{" "}
              เมื่อหมดอายุหรือถูกลบ ทั้งลิงก์แชร์และลิงก์แก้ไขจะใช้ไม่ได้
            </p>
          </PrivacySection>

          <PrivacySection title="เว็บจำอะไรไว้ในเครื่องของฉัน?" icon={Cookie}>
            <p>
              เบราว์เซอร์จำบิลที่คุณทำค้างและประวัติบิล เพื่อให้กลับมาดูหรือทำต่อในเบราว์เซอร์เดิมได้
            </p>
            <p>
              เมื่อกด «ไปใส่รายการสินค้า» harn-tee จะเริ่มบันทึกบิลที่ทำค้างไว้บนเซิร์ฟเวอร์
              และบันทึกข้อมูลที่คุณกรอกต่อ แม้คุณยังไม่ได้กดสร้างลิงก์แชร์ คุณใช้ลิงก์แก้ไขเพื่อเปิดบิลทำต่อบนเครื่องอื่นได้
            </p>
            <p>ถ้าใช้เลขบัตรประชาชนเป็นพร้อมเพย์ คุณจะต้องกรอกเลขใหม่เมื่อเปิดกลับมาทำบิลที่ค้างไว้</p>
            <p>
              Cloudflare ใช้คุกกี้ชื่อ <code className="rounded bg-muted px-1 text-sm text-foreground">__cf_bm</code>{" "}
              เพื่อช่วยป้องกันการเข้าเว็บอัตโนมัติที่ผิดปกติ คุกกี้นี้หมดอายุเมื่อไม่มีการใช้งานต่อเนื่อง 30 นาที
            </p>
          </PrivacySection>
        </div>
      </article>
    </main>
  );
}
