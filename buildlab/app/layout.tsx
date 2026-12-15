import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "BP BuildLab", description: "Build your rack. Check your fit." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
