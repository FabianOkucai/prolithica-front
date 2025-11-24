import type { Metadata } from 'next'
import './globals.css'
import { DataProvider } from '@/contexts/DataContext'

export const metadata: Metadata = {
  title: 'Parliament Workflow App',
  description: 'Streamlining Parliamentary Processes Through Innovation',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="h-full font-sf antialiased bg-gray-50 text-gray-900">
        <DataProvider>
          <div className="min-h-full">
            {children}
          </div>
        </DataProvider>
      </body>
    </html>
  )
}
