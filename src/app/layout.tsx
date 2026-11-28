import type { Metadata } from "next";
import { Instrument_Sans, Libre_Baskerville, Poppins } from "next/font/google";
import { Toaster } from "@/components/ui/toast";
import "./globals.css";

const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"] });
const libre = Libre_Baskerville({ variable: "--font-libre", subsets: ["latin"], weight: ["400", "700"] });
const poppins = Poppins({ variable: "--font-poppins-var", subsets: ["latin"], weight: ["300", "400", "500", "600"] });

export const metadata: Metadata = {
  title: "Estelle — Build a personal brand that becomes a legacy",
  description:
    "Attract global opportunities, become an influencer, and transform your personal brand through guided courses and resources.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${instrument.variable} ${libre.variable} ${poppins.variable} antialiased`}>
      <body><Toaster>{children}</Toaster></body>
    </html>
  );
}
