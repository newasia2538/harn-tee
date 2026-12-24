"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FULL_RECEIPT_FRAME, isReceiptFrameValid, type ReceiptCorner, type ReceiptFrame } from "@/lib/harn-tee/receipt-image";

const CORNERS = ["ซ้ายบน", "ขวาบน", "ขวาล่าง", "ซ้ายล่าง"];
const ARROWS: Record<string, ReceiptCorner> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
};

export function ReceiptFramePicker({ url, onScan, onCancel }: {
  url: string;
  onScan: (frame: ReceiptFrame | undefined, enhance: boolean) => void;
  onCancel: () => void;
}) {
  const [frame, setFrame] = useState(FULL_RECEIPT_FRAME);
  const [ratio, setRatio] = useState<number | null>(null);
  const [previewError, setPreviewError] = useState(false);
  const [enhance, setEnhance] = useState(false);
  const picture = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; corner: ReceiptCorner } | null>(null);
  const changed = frame.some(({ x, y }, index) => x !== FULL_RECEIPT_FRAME[index].x || y !== FULL_RECEIPT_FRAME[index].y);
  const polygon = frame.map(({ x, y }) => `${x * 100}% ${y * 100}%`).join(", ");
  const first = `${frame[0].x * 100}% ${frame[0].y * 100}%`;

  const move = (index: number, x: number, y: number) => {
    setFrame((previous) => {
      const next: [ReceiptCorner, ReceiptCorner, ReceiptCorner, ReceiptCorner] = [...previous];
      next[index] = { x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) };
      return isReceiptFrameValid(next) ? next : previous;
    });
  };

  return (
    <Card className="border-[#d6e5dc] bg-[#f9fcf8] shadow-none">
      <CardHeader className="px-4">
        <CardTitle className="text-xl text-[#1c4036]">จัดกรอบใบเสร็จ</CardTitle>
        <p className="text-sm leading-6 text-[#315f50]">ลากจุดทั้งสี่ให้ตรงมุมใบเสร็จและเก็บชื่อรายการกับราคาให้ครบ ถ้ารูปชัดและตรงแล้ว กดอ่านใบเสร็จได้เลย</p>
      </CardHeader>
      <CardContent className="space-y-4 p-4 pt-0">
        {!previewError && <div className="px-5 py-3">
          <div ref={picture} className="relative mx-auto" style={{ width: ratio ? `min(100%, ${ratio * 56}svh)` : "100%" }}>
            <Image
              alt="รูปใบเสร็จก่อนสแกน"
              src={url}
              unoptimized
              width={480}
              height={640}
              draggable={false}
              className="block h-auto w-full rounded-md"
              onLoad={({ currentTarget }) => setRatio(currentTarget.naturalWidth / currentTarget.naturalHeight)}
              onError={() => setPreviewError(true)}
            />
            {ratio !== null && <>
              <div
                className="pointer-events-none absolute inset-0 bg-black/55"
                style={{ clipPath: `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${polygon}, ${first})` }}
              />
              {frame.map((point, index) => (
                <button
                  key={CORNERS[index]}
                  type="button"
                  aria-label={`ปรับมุม${CORNERS[index]} ใช้ปุ่มลูกศรเพื่อเลื่อน`}
                  className="absolute grid size-10 -translate-x-1/2 -translate-y-1/2 touch-none cursor-move place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-[#1c4036]"
                  style={{ left: `${point.x * 100}%`, top: `${point.y * 100}%` }}
                  onPointerDown={(event) => {
                    if (!event.isPrimary || event.button !== 0) return;
                    drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, corner: point };
                    event.currentTarget.setPointerCapture(event.pointerId);
                  }}
                  onPointerMove={(event) => {
                    const start = drag.current;
                    const bounds = picture.current?.getBoundingClientRect();
                    if (start?.id !== event.pointerId || !bounds?.width || !bounds.height) return;
                    move(index, start.corner.x + (event.clientX - start.x) / bounds.width, start.corner.y + (event.clientY - start.y) / bounds.height);
                  }}
                  onLostPointerCapture={() => { drag.current = null; }}
                  onKeyDown={(event) => {
                    const direction = ARROWS[event.key];
                    if (!direction) return;
                    event.preventDefault();
                    const step = event.shiftKey ? 0.05 : 0.01;
                    move(index, point.x + direction.x * step, point.y + direction.y * step);
                  }}
                >
                  <span className="size-5 rounded-full border-[3px] border-white bg-[#2e7255] shadow" />
                </button>
              ))}
            </>}
          </div>
        </div>}
        {previewError && <p role="alert" className="text-sm text-[#88492e]">เปิดรูปตัวอย่างไม่ได้ ลองเลือกรูป JPG, PNG หรือ WebP</p>}
        <p className="text-sm text-[#315f50]">ถ้าตัวหนังสือเบลอหรือมีแสงสะท้อนบังราคา ให้ถ่ายใหม่จากด้านบนในที่แสงสม่ำเสมอ</p>
        <label className="flex min-h-11 items-center gap-2 text-sm font-medium text-[#315f50]">
          <input type="checkbox" checked={enhance} onChange={(event) => setEnhance(event.target.checked)} className="size-4 accent-[#2e7255]" />
          เพิ่มความชัดให้บิลซีดหรือมีเงา
        </label>
        <div className="flex flex-wrap gap-2">
          <Button type="button" disabled={previewError} onClick={() => onScan(changed ? frame : undefined, enhance)} className="bg-[#2e7255] text-white hover:bg-[#245d46]">
            อ่านใบเสร็จ
          </Button>
          {changed && <Button type="button" variant="outline" onClick={() => setFrame(FULL_RECEIPT_FRAME)}>คืนกรอบเดิม</Button>}
          <Button type="button" variant="outline" onClick={onCancel}>เลือกรูปใหม่</Button>
        </div>
      </CardContent>
    </Card>
  );
}
