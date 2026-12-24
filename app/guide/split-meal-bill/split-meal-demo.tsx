"use client";

import { useState } from "react";
import { calculateBill, formatBaht } from "@/lib/harn-tee/money";
import type { ItemDraft, ParticipantDraft } from "@/lib/harn-tee/types";

const participants: ParticipantDraft[] = [
  { id: "may", name: "เมย์", order: 0 },
  { id: "ton", name: "ต้น", order: 1 },
  { id: "por", name: "ปอ", order: 2 },
  { id: "nut", name: "นัท", order: 3 },
];

const exampleItems: ItemDraft[] = [
  { id: "food", name: "อาหารจานกลาง", priceSatang: 60_000, payerIds: ["may", "ton", "por", "nut"], order: 0 },
  { id: "drinks", name: "เครื่องดื่ม", priceSatang: 30_000, payerIds: ["may", "ton", "por"], order: 1 },
];

export function SplitMealDemo() {
  const [items, setItems] = useState(exampleItems);
  const result = calculateBill({ participants, items, vatPercent: 0, serviceChargePercent: 0 });

  function togglePayer(itemId: string, participantId: string) {
    setItems((current) => current.map((item) => {
      if (item.id !== itemId) return item;
      const selected = item.payerIds.includes(participantId);
      if (selected && item.payerIds.length === 1) return item;
      const payerIds = selected
        ? item.payerIds.filter((id) => id !== participantId)
        : [...item.payerIds, participantId];
      return { ...item, payerIds };
    }));
  }

  return (
    <section aria-labelledby="meal-demo-title" className="rounded-[1.75rem] border border-[#d6e6dd] bg-white p-4 shadow-[0_16px_45px_rgb(23_63_53/8%)] sm:p-7">
      <header className="mb-5 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <div>
          <h2 id="meal-demo-title" className="font-display text-2xl font-semibold">ลองแบ่งบิล 4 คน</h2>
          <p id="meal-demo-rule" className="mt-2 max-w-xl leading-7 text-[#405c53]">
            เลือกคนร่วมจ่ายแต่ละรายการเพื่อดูยอดใหม่ทันที แต่ละรายการต้องมีคนร่วมจ่ายอย่างน้อย 1 คน
          </p>
        </div>
        <button type="button" onClick={() => setItems(exampleItems)} className="min-h-11 rounded-xl border border-[#c9ded3] px-3.5 py-2 font-semibold text-[#285f4d] hover:bg-[#f2f8f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7256]">
          คืนค่าตัวอย่าง
        </button>
      </header>

      <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
        <div className="min-w-0 space-y-4">
          {items.map((item) => (
            <fieldset key={item.id} aria-describedby="meal-demo-rule" className="min-w-0 rounded-2xl border border-[#d6e6dd] bg-[#f7faf8] px-3 pb-4 pt-2 sm:px-4">
              <legend className="max-w-full px-2 font-semibold">
                {item.name} <span className="ml-1 whitespace-nowrap font-medium tabular-nums text-[#405c53]">{formatBaht(item.priceSatang)} บาท</span>
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {participants.map((person) => {
                  const selected = item.payerIds.includes(person.id);
                  return (
                    <label key={person.id} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-[#d8e4dd] bg-white px-2.5 py-2 text-base has-[:checked]:border-[#76a890] has-[:checked]:bg-[#eaf5ee] has-[:disabled]:cursor-default sm:px-3">
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={selected && item.payerIds.length === 1}
                        onChange={() => togglePayer(item.id, person.id)}
                        className="size-4 shrink-0 accent-[#2f7256] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f7256]"
                      />
                      {person.name}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <section aria-labelledby="meal-demo-totals" className="min-w-0 rounded-2xl bg-[#eef5f0] px-4 py-4 sm:px-5">
          <h3 id="meal-demo-totals" className="font-display text-lg font-semibold">แต่ละคนจ่ายเท่าไร</h3>
          <ul aria-live="polite" className="mt-2 divide-y divide-[#cfdfd5]">
            {result.participants.map((person) => (
              <li key={person.participantId} className="py-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 font-semibold">
                  <span>{person.name}</span>
                  <span className="whitespace-nowrap tabular-nums">{formatBaht(person.amountDueSatang)} บาท</span>
                </div>
                <p className="mt-0.5 text-sm leading-6 text-[#405c53]">
                  {person.lineItems.map((item) => `${item.name} ${formatBaht(item.totalSatang)} บาท`).join(" · ") || "ไม่มีรายการร่วมจ่าย"}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-1 flex flex-wrap items-baseline justify-between gap-x-2 border-t border-[#cfdfd5] pt-3 font-semibold">
            <span>ยอดรวมที่ต้องจ่าย</span>
            <span className="whitespace-nowrap tabular-nums">{formatBaht(result.collectedTotalSatang)} บาท</span>
          </p>
        </section>
      </div>
    </section>
  );
}
