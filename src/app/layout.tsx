import type { Metadata } from "next";
import "./globals.css";
import { BookingProvider } from "@/hooks/use-booking-store";
import { ToastProvider } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "LEISURE | Luxury Grooming & Bridal Sanctuary",
  description:
    "Bespoke grooming, precision hair architecture, and luxury bridal rituals at LEISURE Salon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#131018] text-white selection:bg-[#904C77] selection:text-white">
        <BookingProvider>
          <ToastProvider>{children}</ToastProvider>
        </BookingProvider>
      </body>
    </html>
  );
}
