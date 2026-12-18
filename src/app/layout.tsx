import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portable Veterinary PCR Analyzer | Yinrui Bio",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
