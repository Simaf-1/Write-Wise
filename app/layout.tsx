import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/side-bar";
import { ThemeProvider } from "@/components/theme-provider";

interface RootLayoutProps {
  children: React.ReactNode;
}

export const metadata: Metadata = {
  title: "Write Wise",
  description: "We provide Saas for AI Writer",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <>
      <html lang="en" suppressHydrationWarning>
        <head />
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <div className="flex">
              <Sidebar />
              {children}
            </div>
          </ThemeProvider>
        </body>
      </html>
    </>
  );
}
