import type { Metadata } from 'next'
import '../styles/globals.css'

// Loaded in the browser. next/font downloads these during `next build`, and
// the current Google font URLs crash that step on Vercel.
const googleFontStylesheets = [
  'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Roboto:wght@400;500;700;900&family=Inter:wght@400;500;600;700&family=Open+Sans:wght@400;500;600;700&family=Bebas+Neue&display=swap',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800;900&family=Montserrat:wght@300;400;500;600;700;800;900&family=Raleway:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&family=Lato:wght@300;400;700;900&family=Merriweather:wght@300;400;700;900&family=Nunito:wght@300;400;500;600;700;800;900&family=Comfortaa:wght@300;400;500;600;700&display=swap',
]

export const metadata: Metadata = {
  title: 'My Personal Website & Digital Diary',
  description: 'A portfolio and digital diary documenting life, career, hobbies, and thoughts',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {googleFontStylesheets.map((href) => (
          <link key={href} href={href} rel="stylesheet" />
        ))}
      </head>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
