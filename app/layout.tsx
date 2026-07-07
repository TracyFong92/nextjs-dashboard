import '@/app/ui/global.css';
import { play} from '@/app/ui/fonts';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${play.className} antialiased`}>{children}</body>
    </html>
  );
}
