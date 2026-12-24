import { Onest } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-onest",
});

export const metadata = {
  title: `${site.name}, mobile and web developer`,
  description: site.description,
};

export const viewport = { themeColor: "#020824" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={cn("dark antialiased", onest.variable)}>
      <body>{children}</body>
    </html>
  );
}
