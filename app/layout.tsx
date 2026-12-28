import type { Metadata } from "next";
import "./globals.css";
import DefaultNavbar from "./_components/default-navbar";
import Footer from "./_components/footer";

export const metadata: Metadata = {
  title: "かな QUIZ / Kana Quiz",
  description: "Practice Japanese Hiragana and Katakana.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-[#faf9f6] text-stone-900">
        <DefaultNavbar />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
