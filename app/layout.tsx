import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "OmniX",
  description: "Start your OmniX journey and become a whale on HyperEVM on this landing page.",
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
        className={`${inter.className} my-2 antialiased`}
      >
        <div className='fixed h-screen w-screen my-2 -z-10 bg-center bg-cover bg-no-repeat bg-default-background blur-md'></div>
        {children}
      </body>
    </html>
  );
}
