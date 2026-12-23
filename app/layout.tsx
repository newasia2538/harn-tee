import type { Metadata } from "next";
import "./globals.css";
import {BillHistoryProvider} from "@/lib/harn-tee/bill-history-provider";

export const metadata: Metadata = {
  title: "harn-tee — หารที",
  description: "ช่วยหารบิลที่เราจ่ายกันไปแบบชัดเจนและตรวจสอบได้",
  referrer: "no-referrer",
  icons: {
    icon: { url: "/harn-tee-icon-192.png", type: "image/png", sizes: "192x192" },
    shortcut: "/harn-tee-icon-192.png",
    apple: "/harn-tee-icon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="antialiased"><BillHistoryProvider>{children}</BillHistoryProvider></body>
    </html>
  );
}
