import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kisan Mitra — AI Farm Advisory | కిసాన్ మిత్ర',
  description: 'Multilingual AI farming assistant for Indian farmers — Telugu, Hindi, English',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="te">
      <body>{children}</body>
    </html>
  )
}
