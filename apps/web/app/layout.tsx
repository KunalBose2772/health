import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import { Toaster } from 'react-hot-toast';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

export const metadata: Metadata = {
    title: {
        template: '%s | Global Webify HMS',
        default: 'Global Webify HMS – Hospital Management System',
    },
    description:
        "India's most scalable SaaS Hospital Management System. Manage patients, appointments, billing, pharmacy, lab & more.",
    keywords: ['hospital management', 'HMS', 'healthcare ERP', 'India', 'SaaS'],
    authors: [{ name: 'Global Webify' }],
    metadataBase: new URL('https://globalwebify.com'),
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} font-sans antialiased`}>
                <Providers>
                    {children}
                    <Toaster
                        position="top-right"
                        toastOptions={{
                            duration: 4000,
                            style: {
                                background: '#1e293b',
                                color: '#f8fafc',
                                borderRadius: '10px',
                                border: '1px solid #334155',
                            },
                        }}
                    />
                </Providers>
            </body>
        </html>
    );
}
