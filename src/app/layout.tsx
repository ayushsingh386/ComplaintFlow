import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ComplaintFlow | Campus Service Desk',
  description: 'A clear, responsive complaint management workspace for campus communities.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
