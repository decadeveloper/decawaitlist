import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Join the DECA waitlist", description = "Good work starts with the right connection. Be the first to know when DECA opens in Nigeria.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" } };
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0b3427" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
