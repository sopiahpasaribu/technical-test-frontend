'use client'

import React from 'react'
import { 
  HeartOutlined,
  ShoppingOutlined
} from '@ant-design/icons'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
      <div className="max-w-6xl mx-auto px-6 py-12">
        
        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center border border-white/30">
                <ShoppingOutlined className="text-xl text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Daily Finds</h3>
                <p className="text-white/80 text-sm">Premium Lifestyle Store</p>
              </div>
            </div>
            <p className="text-white/80 text-sm">
              Curated products for your everyday life. Quality you can trust.
            </p>
          </div>

        </div> 

        {/* Bottom */}
        <div className="border-t border-white/20 pt-6 text-center">
          <p className="text-white/70 text-sm">
            © {new Date().getFullYear()} Daily Finds. Made with <HeartOutlined className="text-red-400 inline mx-1" /> for you.
          </p>
        </div>

      </div>
    </footer>
  )
}
