import type { Metadata } from 'next'
import './globals.css'
import { DataProvider } from '@/contexts/DataContext'
import { AuthProvider } from '@/contexts/AuthContext'
import { StorageProvider } from '@/contexts/StorageContext'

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
      <body className="h-full font-sf antialiased bg-white text-black" id="app-body">
        <DataProvider>
          <StorageProvider>
            <AuthProvider>
              <div className="min-h-full">
                {children}
              </div>
            </AuthProvider>
          </StorageProvider>
        </DataProvider>
      </body>
    </html>
  )
}
