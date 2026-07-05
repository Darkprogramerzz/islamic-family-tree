import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Islamic Family Tree',
  description: 'A family tree app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
