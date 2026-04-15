import './globals.scss'

export const metadata = {
  title: 'M.Tech CSE Program',
  description: 'M.Tech Computer Science and Engineering Program Overview',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
