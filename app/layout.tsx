import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreyash Dere — Software Developer Portfolio",
  description:
    "Personal portfolio of Shreyash S. Dere: Intern at Teliolabs Communication, React.js, Python, Java, SQL, AI & Telecom OSS engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#080808] text-white selection:bg-[#ff4d00] selection:text-white">
        <Script id="spa-github-pages-redirect" strategy="beforeInteractive">
          {`(function (l) {
  if (l.search[1] === "/") {
    var decoded = l.search
      .slice(1)
      .split("&")
      .map(function (s) {
        return s.replace(/~and~/g, "&");
      })
      .join("?");
    window.history.replaceState(
      null,
      null,
      l.pathname.slice(0, -1) + decoded + l.hash
    );
  }
})(window.location);`}
        </Script>
        {children}
      </body>
    </html>
  );
}
