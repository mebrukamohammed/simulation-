import "./globals.css";
import KokebBoot from "../components/KokebBoot";

export const metadata = { title: "Kokeb Simulation", icons: { icon: "./logo.webp" } };
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#16303f" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href="./logo.webp" type="image/webp" />
      </head>
      <body>
        {children}
        <KokebBoot />
      </body>
    </html>
  );
}
