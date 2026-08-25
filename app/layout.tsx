import type { Metadata } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  title: 'Varun Gundla - Web Developer & Designer',
  description: 'Portfolio of Varun Gundla - Web Developer, AI Enthusiast, Designer, and Video Editor',
  openGraph: {
    title: 'Varun Gundla',
    description: 'Web Developer & Designer Portfolio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-white text-black">
        {children}
      </body>
    </html>
  )
}
