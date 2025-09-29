import NavBar from "./navBar.js";
import "./globals.css";
// import { Geist, Geist_Mono } from "next/font/google";
import { Metadata } from "next";

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "::Home",
};
export default function HomeLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="flex flex-col justify-end gap-15 px-6  ">
        {
          <>
            <NavBar />
            {children}
          </>
        }
      </body>
    </html>
  );
}
