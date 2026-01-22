import type { Metadata } from "next";
import "./globals.css"; // 必须确保这一行存在

export const metadata: Metadata = {
  title: "Thought Loom",
  description: "Independent Thinking Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning 解决手机上的红屏报错
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-black text-white h-full w-full overflow-hidden">
        {children}
      </body>
    </html>
  );
}