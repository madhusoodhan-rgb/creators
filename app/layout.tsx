import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'CreatorOS — AI Content Studio', description: 'Repurpose, refine and plan content with your AI creative partner.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
