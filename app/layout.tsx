import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreyash Dere — Software Developer Portfolio",
  description:
    "Personal portfolio of Shreyash S. Dere: Intern at Teliolabs, React.js, Python, Java, SQL, AI & Telecom OSS engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#080808] text-white selection:bg-[#ff4d00] selection:text-white">
        {children}
      </body>
    </html>
  );
}
