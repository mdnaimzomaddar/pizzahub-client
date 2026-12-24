import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import "./globals.css";
import { Playfair_Display } from "next/font/google";
import FavoritesProvider from "@/components/FavoritesProvider";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Good pizza.Good people.",
  description: "Find the little local pizzerias making big, beautiful pies worth staying in for. Hot & fresh pizza delivered to your door.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="flex flex-col" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <FavoritesProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <Toaster richColors position="top-right" />
          </FavoritesProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
