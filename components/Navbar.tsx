'use client'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import {
  HomeOutlined,
  ShoppingOutlined,
  LogoutOutlined,
  AppstoreOutlined,
  UserOutlined,
  MenuOutlined,
  CloseOutlined
} from '@ant-design/icons'
import { useState } from 'react'
import '../styles/globals.css'

export default function Navbar() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const menuItems = [
    { key: '/dashboard', icon: <HomeOutlined />, label: 'Dashboard', path: '/dashboard' },
    { key: '/products', icon: <ShoppingOutlined />, label: 'Products', path: '/products' }
  ]

  const handleNavigation = (path: string) => {
    router.push(path)
    setMobileMenuOpen(false)
  }

  const handleLogout = () => {
    logout()
    setMobileMenuOpen(false)
  }

  const isLoginPage = pathname === '/login'
  const showMenuItems = user && !isLoginPage
  const showLogoOnly = isLoginPage

  return (
    <>
      <nav className="flex items-center justify-between bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 px-6 h-16 shadow-2xl sticky top-0 z-50 backdrop-blur-lg border-b border-white/30">

        <div
          onClick={() => handleNavigation(user ? '/dashboard' : '/')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <ShoppingOutlined className="text-white text-3xl drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
          <div className="flex flex-col">
            <span className="text-3xl font-extrabold text-white drop-shadow-lg transition-all duration-300 group-hover:scale-105">
              Daily Finds
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {showMenuItems && menuItems.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavigation(item.path)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 text-sm font-semibold border-2
                ${pathname === item.key
                  ? 'bg-white text-purple-600 border-white shadow-lg scale-105'
                  : 'text-white/90 border-transparent hover:bg-white/20 hover:text-white hover:scale-105'
                }`}
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </button>
          ))}

          {showMenuItems && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-white/25 hover:bg-white/35 border-2 border-white/30 text-white font-semibold text-sm px-4 py-2 rounded-xl backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 group"
            >
              <LogoutOutlined className="text-base group-hover:rotate-180 transition-transform duration-500" />
              <span>Logout</span>
            </button>
          )}

          {!user && !isLoginPage && (
            <button
              onClick={() => handleNavigation('/login')}
              className="flex items-center gap-2 bg-white/25 hover:bg-white/35 border-2 border-white/30 text-white font-semibold text-sm px-4 py-2 rounded-xl backdrop-blur-md transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 group"
            >
              <UserOutlined className="text-base group-hover:scale-110 transition-transform duration-300" />
              <span>Get Started</span>
            </button>
          )}

          {!isLoginPage && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/25 border-2 border-white/30 text-white backdrop-blur-md transition-all duration-300 hover:bg-white/35 hover:scale-110 hover:shadow-2xl"
            >
              {mobileMenuOpen ? <CloseOutlined /> : <MenuOutlined />}
            </button>
          )}
        </div>
      </nav>

      {mobileMenuOpen && !isLoginPage && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-lg" onClick={() => setMobileMenuOpen(false)}>
          <div className="absolute top-16 right-0 left-0 bg-gradient-to-br from-white to-gray-50 shadow-2xl border-b border-white/30 backdrop-blur-xl animate-slideDown" onClick={(e) => e.stopPropagation()}>
            {user ? (
              <div className="p-6">
                <div className="space-y-3 mb-6">
                  {menuItems.map((item) => (
                    <button
                      key={item.key}
                      onClick={() => handleNavigation(item.path)}
                      className={`flex items-center gap-4 w-full px-5 py-4 rounded-2xl transition-all duration-300 text-base font-semibold border-2
                        ${pathname === item.key
                          ? 'bg-indigo-500 text-white border-indigo-400 shadow-lg scale-105'
                          : 'text-gray-700 border-gray-200 hover:bg-gray-100 hover:scale-105 hover:shadow-lg'
                        }`}
                    >
                      <span className="text-lg">{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-4 w-full px-5 py-4 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 text-white text-base font-semibold border-2 border-red-400 transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
                >
                  <LogoutOutlined className="text-lg" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="text-center p-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <UserOutlined className="text-white text-2xl" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Welcome!</h3>
                <p className="text-gray-600 text-sm mb-6">Sign in to access your account</p>
                <button
                  onClick={() => handleNavigation('/login')}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-base font-semibold border-2 border-indigo-400 transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95 mb-3"
                >
                  Sign In Now
                </button>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 rounded-2xl bg-gray-100 text-gray-600 text-base font-semibold border-2 border-gray-200 transition-all duration-300 hover:bg-gray-200"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  )
}
