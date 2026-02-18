import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Portal - InstSecInvest',
  description: 'Administration panel for InstSecInvest platform',
  robots: 'noindex, nofollow',
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
