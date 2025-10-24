import { AuthProvider } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer' // import Footer

export const metadata = {
  title: 'Daily Finds',
  description: 'Dashboard frontend with Firebase auth',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen font-sans flex flex-col">
        <AuthProvider>
          <Navbar />
          <main className="p-6 lg:p-10 flex-1">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  )
}
