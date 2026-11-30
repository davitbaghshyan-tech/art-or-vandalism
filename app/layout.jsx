
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import { SITE_NAME } from "@/lib/constants";

export const metadata = {
  title: "Art or Vandalism?",
  description: "Look at graffiti, cast your vote, and see what everyone thinks.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar siteName={SITE_NAME} />
        {children}
      </body>
    </html>
  );
}
