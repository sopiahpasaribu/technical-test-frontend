'use client'
import { useState, useEffect } from 'react'
import { createOrUpdateProduct } from '../lib/api'
import { useAuth } from '../context/AuthContext'

export default function ProductModal({ open, onClose, editing }: any) {
  const { getToken } = useAuth()
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [price, setPrice] = useState<number | undefined>(undefined)
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({})

  useEffect(() => {
    if (editing) {
      setName(editing.name || '')
      setPrice(editing.price)
    } else {
      setName('')
      setPrice(undefined)
    }
    setErrors({})
  }, [editing, open])

  const validate = () => {
    const newErrors: any = {}
    if (!name) newErrors.name = 'Please input name'
    if (price === undefined || price === null) newErrors.price = 'Please input price'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    try {
      setLoading(true)
      const token = await getToken()
      await createOrUpdateProduct(token, { id: editing?.id, name, price })
      alert(editing ? 'Product updated' : 'Product created')
      onClose() 
    } catch (err) {
      alert('Failed to save product')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
        <h2 className="text-lg font-semibold mb-4">{editing ? 'Edit Product' : 'Add Product'}</h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              type="number"
              value={price ?? ''}
              onChange={(e) => setPrice(Number(e.target.value))}
              className={`w-full border rounded px-3 py-2 focus:outline-none focus:ring ${
                errors.price ? 'border-red-500' : 'border-gray-300'
              }`}
            />
            {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save'}
          </button>
        </form>

        {/* Tombol Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          ×
        </button>

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center rounded-lg">
            <div className="loader border-t-4 border-b-4 border-white w-10 h-10 rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      <style jsx>{`
        .loader {
          border-top-color: transparent;
          border-bottom-color: transparent;
        }
      `}</style>
    </div>
  )
}
