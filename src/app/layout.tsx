import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Montserrat } from "next/font/google";



export const metadata: Metadata = {
  title: 'Parking Spot Reminder - Never Forget Where You Parked',
  description: 'One-tap GPS parking spot saver with walking directions and meter reminders. Simplify your parking experience.',
  keywords: ["parking app, GPS, car locator, parking reminder, parking meter, find my car, parking solution"],
  openGraph: {
    "title": "Parking Spot Reminder - Never Forget Where You Parked",
    "description": "One-tap GPS parking spot saver with walking directions and meter reminders. Simplify your parking experience.",
    "url": "https://www.parkingspotreminder.com",
    "siteName": "Parking Spot Reminder",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/woman-holding-vertical-copy-space-mobile-phone_23-2148696868.jpg",
        "alt": "Parking Spot Reminder app screenshot"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Parking Spot Reminder - Never Forget Where You Parked",
    "description": "One-tap GPS parking spot saver with walking directions and meter reminders. Simplify your parking experience.",
    "images": [
      "http://img.b2bpic.net/free-photo/woman-holding-vertical-copy-space-mobile-phone_23-2148696868.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${montserrat.variable} ${inter.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
