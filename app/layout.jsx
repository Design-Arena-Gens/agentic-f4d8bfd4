import "./globals.css";

export const metadata = {
  title: "Rouge & Noire | Logo Concept",
  description: "Minimal brand concept for Rouge & Noire."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
