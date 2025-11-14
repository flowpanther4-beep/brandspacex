import "./globals.css";

export const metadata = {
  title: "Brand Space – Million Pixel Grid",
  description: "A global social network on a million-pixel grid.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
