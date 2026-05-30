import type { Metadata } from 'next';
import ReduxProvider from '@/providers/ReduxProvider';
// import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Enterprise Learning Management System',
  description: 'Production-Grade Digital Academy Client Interface',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}