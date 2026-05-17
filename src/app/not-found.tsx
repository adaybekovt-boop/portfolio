import Link from 'next/link';

export const metadata = {
  title: '404 — Tamirlan Adaybekov',
};

export default function RootNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          background: '#0a0a0a',
          color: '#f4f4f0',
          fontFamily:
            "'Hanken Grotesk', ui-sans-serif, system-ui, sans-serif",
          minHeight: '100dvh',
          margin: 0,
          padding: '6rem 1.5rem',
        }}
      >
        <p
          style={{
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            fontSize: '0.75rem',
            letterSpacing: '0.08em',
            color: '#8b8b85',
            textTransform: 'lowercase',
          }}
        >
          404
        </p>
        <h1
          style={{
            fontSize: 'clamp(2rem, 6vw, 4rem)',
            margin: '1.5rem 0',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}
        >
          This page doesn’t exist.
        </h1>
        <Link
          href="/"
          style={{
            fontFamily: "'JetBrains Mono', ui-monospace, monospace",
            fontSize: '0.85rem',
            color: '#f4f4f0',
            borderBottom: '1px solid #8b8b85',
            paddingBottom: '0.15rem',
          }}
        >
          ← Back home
        </Link>
      </body>
    </html>
  );
}
