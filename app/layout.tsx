import type { Metadata } from "next";
import "./globals.css";
import { DocumentLink } from "@/components/harn-tee/document-link";
import {BillHistoryProvider} from "@/lib/harn-tee/bill-history-provider";
import { privacyPath } from "@/lib/harn-tee/site-url";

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
      <body className="antialiased">
        <BillHistoryProvider>{children}</BillHistoryProvider>
        <footer
          className="border-t border-border bg-card px-4 pt-2 text-sm text-[#24445c] sm:px-6"
          style={{ paddingBottom: "calc(0.5rem + env(safe-area-inset-bottom) + var(--harn-bottom-clearance, 0px))" }}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4">
            <span className="font-display font-semibold text-foreground">harn-tee</span>
            <DocumentLink href={privacyPath} className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
              ประกาศความเป็นส่วนตัว
            </DocumentLink>
          </div>
        </footer>
      </body>
    </html>
  );
}
