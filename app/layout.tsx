import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Creative Director's Room",
  description: "An immersive workspace for creative direction, strategy, and storytelling."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
