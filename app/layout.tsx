import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Omni X Protocol",
  description: "Landing Page for Omni X Protocol implemented with Shadcn UI and Next.js",
};
const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased`}
      >
        <div className='fixed h-screen w-screen -z-10 bg-center bg-cover bg-no-repeat bg-default-background blur-md'></div>
        {children}
      </body>
    </html>
  );
}
