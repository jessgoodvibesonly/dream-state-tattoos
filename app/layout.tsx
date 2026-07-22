import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dream State Tattoos | Meaningful Small Tattoos in PEI',
  description: 'A luminous, feminine tattoo experience in Prince Edward Island for meaningful small tattoos, intuitive symbolism, tarot reflection, and intentional artistry.',
  icons: {
    icon: [
      {
        url: '/cloudfavicon.png',
        type: 'image/png',
      },
    ],
    shortcut: '/cloudfavicon.png',
    apple: '/cloudfavicon.png',
  },
  openGraph: {
    title: 'Dream State Tattoos',
    description: 'Meaningful tattoos. Intuitive artistry. A beautiful experience created just for you.',
    images: ['/cloud-background.jpg.png'],
    type: 'website'
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
