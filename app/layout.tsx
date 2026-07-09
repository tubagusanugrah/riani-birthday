import type { Metadata } from "next";
import { Inter, Outfit, Dancing_Script, Baloo_2 } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const dancingScript = Dancing_Script({ subsets: ["latin"], variable: "--font-cursive" });
const baloo = Baloo_2({ subsets: ["latin"], variable: "--font-playful" });

export const metadata: Metadata = {
  title: "Happy Birthday My Love ❤️",
  description: "A premium interactive birthday website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} ${dancingScript.variable} ${baloo.variable} font-sans antialiased bg-black text-white selection:bg-pink-500/30`}>
        {children}
      </body>
    </html>
  );
}
