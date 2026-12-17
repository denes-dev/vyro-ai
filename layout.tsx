import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'VYRO AI — AI Ad Studio', description: 'Create scroll-stopping product ads with AI.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>;
}
