import "../globals.css"

export const metadata = {
  title: 'Interactive 3D Boiler Feed Pump',
  description: 'Explore our cutting-edge pump technology with an interactive exploded view.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
