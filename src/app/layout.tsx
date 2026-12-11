import Providers from "@/lib/providers";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KORAIL WebApp",
  description: "여행상품/패스 탭 개선",
  icons: {
    icon: "/images/org-logo.jpg",
    apple: "/images/org-logo.jpg",
  },
};
export interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => {
  return (
    <html lang="ko">
      <body cz-shortcut-listen="true" className="h-dvh overflow-hidden">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
};

export default RootLayout;
