import './site.css';

export const metadata = {
  title: 'UBIX Studio & Publishing — Unified Business Integration eXpress',
  description: 'Explore UBIX Studio, our software and cybersecurity projects, leadership team, and educational publications.',
};

export const viewport = { themeColor: '#101c17' };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
