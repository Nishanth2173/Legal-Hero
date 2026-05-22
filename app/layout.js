import './globals.css'

export const metadata = {
  title: 'Legal Work Platform',
  description: 'A single platform to manage every part of your legal work',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-jakarta">{children}</body>
    </html>
  )
}
