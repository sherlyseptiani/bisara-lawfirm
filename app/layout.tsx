import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bisara & Co. Advocates — Counsel that commands the room',
  description: 'Bisara & Co. Advocates — a Jakarta advocacy firm for consequential matters. Partner-led, cross-border legal counsel.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                document.documentElement.setAttribute('data-theme', localStorage.getItem('bisara-theme') || 'dark');
              } catch (e) {}
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Spectral:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="ambient"></div>
        <div className="dots"></div>
        <div id="root">{children}</div>
      </body>
    </html>
  )
}
