import WhatsAppButton from "@/components/common/WhatsAppButton";
import Footer from "@/components/nav&footer/footer";
import Navbar from "@/components/nav&footer/navbar";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="dark:bg-gray-900 dark:text-white bg-gray-900 text-white">
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
