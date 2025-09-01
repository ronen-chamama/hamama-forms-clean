import "./globals.css";
export const metadata = { title: "טפסי חממה" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className="font-sans bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}