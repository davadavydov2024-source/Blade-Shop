import type { Metadata, Viewport } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Blade Shop", description: "Маркетплейс игровых предметов Roblox" };
export const viewport: Viewport = { themeColor: "#0d1017" };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="ru"><body>{children}</body></html>; }
