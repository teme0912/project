import './globals.css';
import Navigation from '@/components/Navigation';
import Background from '@/components/Background';
import AIChatWidget from "@/components/AIChatWidget";

export const metadata = {
  title: 'Temesgen | Trade & Tech',
  description: 'Software Engineer and International Trade Liaison',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0a0a0c] antialiased">
        <Background />
        <Navigation />
        {children}
        <AIChatWidget />
      </body>
    </html>
  );
}