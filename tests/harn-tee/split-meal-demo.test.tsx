// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { SplitMealDemo } from "@/app/guide/split-meal-bill/split-meal-demo";
import { BillHistoryProvider } from "@/lib/harn-tee/bill-history-provider";
import { openDraftStore } from "@/lib/harn-tee/draft-store";
import { splitMealGuidePath } from "@/lib/harn-tee/site-url";

vi.mock("next/navigation", () => ({ usePathname: vi.fn() }));
vi.mock("@/lib/harn-tee/draft-store", () => ({ openDraftStore: vi.fn() }));

afterEach(cleanup);

it("recalculates when the fourth person shares drinks and resets the example", async () => {
  const user = userEvent.setup();
  render(<SplitMealDemo />);
  const drinks = screen.getByRole("group", { name: /เครื่องดื่ม/ });
  const totals = within(screen.getByRole("region", { name: "แต่ละคนจ่ายเท่าไร" }));
  const fourthPerson = within(drinks).getByRole<HTMLInputElement>("checkbox", { name: "นัท" });

  expect(fourthPerson.checked).toBe(false);
  expect(totals.getAllByText("250.00 บาท", { exact: true })).toHaveLength(3);
  expect(totals.getByText("150.00 บาท", { exact: true })).toBeTruthy();

  await user.click(fourthPerson);
  expect(fourthPerson.checked).toBe(true);
  expect(totals.getAllByText("225.00 บาท", { exact: true })).toHaveLength(4);
  expect(totals.getByText("900.00 บาท", { exact: true })).toBeTruthy();

  await user.click(screen.getByRole("button", { name: "คืนค่าตัวอย่าง" }));
  expect(fourthPerson.checked).toBe(false);
  expect(totals.getAllByText("250.00 บาท", { exact: true })).toHaveLength(3);
});

it("keeps one payer per item and assigns the full line amount to that person", async () => {
  const user = userEvent.setup();
  render(<SplitMealDemo />);
  const drinks = within(screen.getByRole("group", { name: /เครื่องดื่ม/ }));
  const totals = within(screen.getByRole("region", { name: "แต่ละคนจ่ายเท่าไร" }));

  await user.click(drinks.getByRole("checkbox", { name: "เมย์" }));
  await user.click(drinks.getByRole("checkbox", { name: "ต้น" }));

  const lastPayer = drinks.getByRole<HTMLInputElement>("checkbox", { name: "ปอ" });
  expect(lastPayer.checked).toBe(true);
  expect(lastPayer.disabled).toBe(true);
  expect(totals.getByText("450.00 บาท", { exact: true })).toBeTruthy();
  expect(totals.getByText("900.00 บาท", { exact: true })).toBeTruthy();
});

it("leaves private history unopened on the guide and opens it on returning to the app", () => {
  vi.mocked(usePathname).mockReturnValue(splitMealGuidePath);
  const openStore = vi.mocked(openDraftStore);
  openStore.mockReturnValue(new Promise(() => undefined));
  const app = <BillHistoryProvider><SplitMealDemo /></BillHistoryProvider>;
  const { rerender } = render(app);
  expect(openStore).not.toHaveBeenCalled();

  vi.mocked(usePathname).mockReturnValue("/");
  rerender(<BillHistoryProvider><main /></BillHistoryProvider>);
  expect(openStore).toHaveBeenCalledOnce();
});
