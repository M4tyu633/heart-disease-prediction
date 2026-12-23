import type { Metadata } from "next";
import "./instrument.css";

export const metadata: Metadata = {
  title: "CardioSense · Heart disease model explorer",
  description:
    "Adjust a UCI sample record, inspect each input’s contribution and compare three classifiers across four hospitals. Research demo by Matthew Labrador.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
