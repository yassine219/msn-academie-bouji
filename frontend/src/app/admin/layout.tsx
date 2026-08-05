import { AuthProvider } from '@/lib/context/auth-context';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'Admin - MSN Académie Bouji',
  description: 'Administration de MSN Académie Bouji',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}
