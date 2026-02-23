import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Taller 4 Login",
  description: "Login estático con Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
