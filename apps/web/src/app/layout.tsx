import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar, Footer, FloatingButtons } from "@jobandu/module-shared";

export const metadata: Metadata = {
  title: "Jobandu – Your Recruitment Partner",
  description:
    "Jobandu provides flexible staffing solutions, temporary work, and permanent placement across warehouse, production, and transport sectors.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans text-text-primary bg-white">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <FloatingButtons />
        </Providers>
      </body>
    </html>
  );
}
