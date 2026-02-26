import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "boxicons/css/boxicons.min.css";
import { PlayerProvider } from "@/app/context/PlayerContext";
import { ThemeProvider } from "@/app/context/ThemeContext";
import { AuthProvider } from "@/app/context/AuthContext";
import LayoutClient from "@/components/LayoutClient";
import { Toaster } from "react-hot-toast";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spotify Clone",
  description: "Spotify UI Clone",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Toaster position="top-center" reverseOrder={false} />
        <AuthProvider>
          <ThemeProvider>
            <PlayerProvider>
              <LayoutClient>
                {children}
              </LayoutClient>
            </PlayerProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
