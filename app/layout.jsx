import './site.css';

export const metadata = {
  title: 'UBIX — Unified Business Integration eXpress',
  description: 'UBIX is a software brand founded by Ubaid Habib. Explore DevGuard AI, a final-year code assessment project in development, and learn about future UBIX projects.',
};

export const viewport = { themeColor: '#101c17' };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
