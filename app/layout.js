import "./globals.css";

export const metadata = {
  title: "FRAME — Korean Actress Archive",
  description: "An archive of Korean actresses and their memorable roles."
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
