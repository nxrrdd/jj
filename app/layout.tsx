import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "../src/components/navbar/navbar";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Expression 360 Services India Limited - Revenue Dashboard",
  description: "High-performance premium revenue dashboard with automated data cleaning and real-time visualization.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full w-full overflow-x-hidden" style={{ background: "#f4f6fb" }}>
        <div className="flex min-h-screen w-full">
          <Sidebar />
          <div className="flex flex-col flex-1 min-h-screen min-w-0" style={{ marginLeft: "68px" }}>
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
