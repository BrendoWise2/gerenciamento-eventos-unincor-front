import { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: "Cartilhas Unincor",
  description: "Repositório Unincor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body >
        {children}
      </body>
    </html>
  );
}
