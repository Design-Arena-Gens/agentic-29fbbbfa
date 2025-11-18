import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'World Clock ? Multi-Timezone Manager',
  description: 'Manage and view multiple time zones, share, embed, and integrate.',
  metadataBase: new URL('https://agentic-29fbbbfa.vercel.app')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <header className="container">
          <h1 className="appTitle">World Clock</h1>
          <nav className="nav">
            <a href="/" className="navLink">App</a>
            <a href="/embed" className="navLink">Embed</a>
            <a href="https://agentic-29fbbbfa.vercel.app/api/time?zones=America/Los_Angeles,Europe/London" className="navLink">API</a>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="container footer">Built for seamless timezone management.</footer>
      </body>
    </html>
  );
}
