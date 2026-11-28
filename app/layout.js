import "./globals.css";
export const metadata = { title: "Science Lab" };
export default function RootLayout({ children }) {
  return (<html lang="en"><body>{children}</body></html>);
}
