import "./globals.css";

export const metadata = {
  title: "SPACEBORN | Document Registry",
  description: "Spaceborn Core Systems Document Registry"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}