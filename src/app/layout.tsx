import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'MeditaComigo - Medite junto, cresça em comunidade',
  description: 'Aplicativo de meditação e reflexão espiritual em grupo. Conecte-se com outros através de grupos privados para compartilhar reflexões diárias sobre conteúdo espiritual.',
  keywords: 'meditação, espiritualidade, comunidade, reflexão, evangelho, grupos',
  authors: [{ name: 'MeditaComigo' }],
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1',
  themeColor: '#87A96B',
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'MeditaComigo - Medite junto, cresça em comunidade',
    description: 'Aplicativo de meditação e reflexão espiritual em grupo.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="MeditaComigo" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-TileColor" content="#87A96B" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-gradient-to-br from-warm-beige to-cream">
          {children}
        </div>
        <Toaster 
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(139, 115, 85, 0.1)',
              borderRadius: '12px',
              color: '#5D4E37',
            },
            success: {
              iconTheme: {
                primary: '#87A96B',
                secondary: 'white',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: 'white',
              },
            },
          }}
        />
      </body>
    </html>
  )
} 