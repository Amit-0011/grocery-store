import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/app/components/Sidebar";
import Header from "@/app/components/Header";
import ThemeProvider from "@/context/ThemeContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "700"], // jo chahiye wo weight select karo
});

export const metadata = {
  title: "Grocery Admin Panel",
  description: "Grocery Admin Panel",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className}`}>
        <ThemeProvider>
        <div className="mainWrapper flex">
          <div className="sidebarWrapper w-[18%] min-h-screen bg-white border-r-[1px] border-[rgba(0,0,0,0.1)] shadow-md">
            <Sidebar />
          </div>

          <div className="mainContent w-[82%]">
            <Header />
            {children}
            </div>
        </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
