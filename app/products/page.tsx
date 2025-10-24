'use client'

import React, { useEffect, useState, useCallback } from 'react'
import { Table, Button, Typography, message, Space, Input, Modal, Form, InputNumber } from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, ExclamationCircleOutlined, SearchOutlined } from '@ant-design/icons'
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table'
import { useAuth } from '../../context/AuthContext'
import axios from 'axios'

const { Title } = Typography
const { Search } = Input
const { TextArea } = Input
const { confirm } = Modal

interface Product {
  product_id: string
  product_title: string
  product_price: number
  product_description?: string
  product_image?: string
  product_category?: string
  created_timestamp: string
  updated_timestamp: string
}

interface ProductForm {
  product_title: string
  product_price: number
  product_description?: string
  product_image?: string
  product_category?: string
}

export default function ProductsPage() {
  const { getToken } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form] = Form.useForm()

  // Pagination & Search
  const [currentPage, setCurrentPage] = useState(1)
  const [pageSize, setPageSize] = useState(10)
  const [total, setTotal] = useState(0)
  const [searchTerm, setSearchTerm] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  // Fetch products
  const fetchProducts = useCallback(async (page: number = 1, limit: number = 10, search: string = '') => {
    setLoading(true)
    try {
      const token = await getToken()
      const offset = (page - 1) * limit

      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        offset: offset.toString(),
      })
      if (search) params.append('search', search)

      const response = await axios.get(`/api/products?${params.toString()}`, {
        headers: { 'Authorization': token || '' }
      })

      if (response.data.is_success) {
        setProducts(response.data.data || [])
        setTotal(response.data.pagination?.total || 0)
      } else {
        message.error('Failed to fetch products')
      }
    } catch (err: any) {
      message.error(err?.response?.data?.error_code || 'Failed to fetch products')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [getToken])

  useEffect(() => {
    fetchProducts(currentPage, pageSize, searchTerm)
  }, [currentPage, pageSize, searchTerm, refreshKey])

  const handleSearch = useCallback((value: string) => {
    setSearchTerm(value.trim())
    setCurrentPage(1)
  }, [])

  const handleTableChange = (pagination: TablePaginationConfig) => {
    setCurrentPage(pagination.current || 1)
    setPageSize(pagination.pageSize || 10)
  }

  const handleCreate = () => {
    setEditingProduct(null)
    form.resetFields()
    setModalOpen(true)
  }

  const handleEdit = (record: Product) => {
    setEditingProduct(record)
    form.setFieldsValue({
      product_title: record.product_title,
      product_price: record.product_price,
      product_description: record.product_description,
      product_image: record.product_image,
      product_category: record.product_category,
    })
    setModalOpen(true)
  }

  const handleDelete = (record: Product) => {
    confirm({
      title: 'Are you sure you want to delete this product?',
      icon: <ExclamationCircleOutlined />,
      content: `Product: ${record.product_title}`,
      okText: 'Yes',
      okType: 'danger',
      cancelText: 'No',
      async onOk() {
        setLoading(true)
        try {
          const token = await getToken()
          const response = await axios.delete(`/api/product?productId=${record.product_id}&product_id=${record.product_id}`, {
            headers: { 'Authorization': token || '' }
          })

          if (response.data.is_success) {
            message.success('Product deleted successfully')
            const remainingItems = total - 1
            const maxPage = Math.ceil(remainingItems / pageSize)
            if (currentPage > maxPage && maxPage > 0) setCurrentPage(maxPage)
            else setRefreshKey(prev => prev + 1)
          } else {
            message.error(response.data.error_code || 'Failed to delete product')
          }
        } catch (err: any) {
          message.error(err?.response?.data?.error_code || 'Failed to delete product')
          console.error(err)
        } finally {
          setLoading(false)
        }
      }
    })
  }

  const handleModalSubmit = async () => {
    try {
      const values = await form.validateFields()
      const token = await getToken()

      if (editingProduct) {
        const response = await axios.put('/api/product', {
          product_id: editingProduct.product_id,
          ...values
        }, { headers: { 'Authorization': token || '' } })

        if (response.data.is_success) {
          message.success('Product updated successfully')
          setModalOpen(false)
          form.resetFields()
          setRefreshKey(prev => prev + 1)
        } else {
          message.error(response.data.error_code || 'Failed to update product')
        }
      } else {
        const response = await axios.post('/api/product', values, { headers: { 'Authorization': token || '' } })
        if (response.data.is_success) {
          message.success('Product created successfully')
          setModalOpen(false)
          form.resetFields()
          setCurrentPage(1)
          setRefreshKey(prev => prev + 1)
        } else {
          message.error(response.data.error_code || 'Failed to create product')
        }
      }
    } catch (err: any) {
      if (err?.errorFields) message.error('Please fill in all required fields')
      else message.error(err?.response?.data?.error_code || 'Failed to save product')
      console.error(err)
    }
  }

  const handleModalClose = () => {
    setModalOpen(false)
    setEditingProduct(null)
    form.resetFields()
  }

  const columns: ColumnsType<Product> = [
    {
      title: 'Image',
      dataIndex: 'product_image',
      key: 'product_image',
      render: (image?: string) => {
        if (!image) return <span className="text-gray-400">-</span>
        return (
          <img
            src={image}
            alt="Product"
            className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 object-cover rounded-lg border border-gray-200"
          />
        )
      },
      width: 80,
      className: 'text-center',
      responsive: ['md'] as any,
    },
    {
      title: 'Product Title',
      dataIndex: 'product_title',
      key: 'product_title',
      ellipsis: true,
      className: 'font-medium text-gray-800 min-w-[75px]'
    },
    {
      title: 'Price',
      dataIndex: 'product_price',
      key: 'product_price',
      render: (price: number) => (
        <span className="font-bold text-gray-600 whitespace-nowrap">
          Rp {price.toLocaleString('id-ID')}
        </span>
      ),
      width: 120,
      className: 'text-center',
      responsive: ['sm'] as any,
    },
    {
      title: 'Category',
      dataIndex: 'product_category',
      key: 'product_category',
      render: (category?: string) => (
        <span className={category ? 'text-gray-700' : 'text-gray-400'}>
          {category || '-'}
        </span>
      ),
      width: 120,
      responsive: ['lg'] as any,
    },
    {
      title: 'Description',
      dataIndex: 'product_description',
      key: 'product_description',
      render: (description?: string) => {
        if (!description) return <span className="text-gray-400">-</span>
        return (
          <span className="text-gray-600 whitespace-pre-wrap break-words line-clamp-2">
            {description}
          </span>
        )
      },
      responsive: ['xl'] as any,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: Product) => (
        <Space size="small" className="flex flex-col sm:flex-row gap-1">
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
            className="bg-blue-500 hover:bg-blue-600 border-none shadow-sm hover:shadow-md transition-all duration-300 text-xs sm:text-sm h-8 sm:h-9"
            size="small"
          >
            <span className="hidden sm:inline">Edit</span>
            <span className="sm:hidden">✏️</span>
          </Button>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record)}
            className="shadow-sm hover:shadow-md transition-all duration-300 text-xs sm:text-sm h-8 sm:h-9"
            size="small"
          >
            <span className="hidden sm:inline">Delete</span>
            <span className="sm:hidden">🗑️</span>
          </Button>
        </Space>
      ),
      width: 140,
      fixed: 'right' as any,
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-4 md:p-6">
      <div className="bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 p-4 sm:p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-3 sm:gap-4 mb-6">
          <div className="flex-1 min-w-0">
            <Title level={2} className="!mb-2 text-gray-800 font-bold text-lg sm:text-2xl">
              Product Management
            </Title>
            <p className="text-gray-600 text-xs sm:text-sm">
              Search by title, description, or category
            </p>
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={handleCreate}
            size="small"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 border-none shadow-md hover:shadow-lg transition-all duration-300 h-9 px-4 rounded-lg font-medium text-sm w-full sm:w-auto"
          >
            <span className="hidden sm:inline">Create Product</span>
            <span className="sm:hidden">Create</span>
          </Button>        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <Search
            placeholder="Search by title, description, or category"
            allowClear
            enterButton={
              <Button
                type="primary"
                className="bg-blue-500 hover:bg-blue-600 border-none h-8 sm:h-9 rounded-md font-medium text-xs px-3"
                icon={<SearchOutlined />}
              >
                <span className="hidden sm:inline">Search</span>
                <span className="sm:hidden">🔍</span>
              </Button>}
            size="large"
            onSearch={handleSearch}
            className="w-full"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <Table
            dataSource={products}
            columns={columns}
            rowKey="product_id"
            loading={loading}
            pagination={{
              current: currentPage,
              pageSize: pageSize,
              total: total,
              showSizeChanger: true,
              showTotal: (total) => (
                <span className="text-gray-600 font-medium text-xs sm:text-sm">
                  Total {total} products
                </span>
              ),
              pageSizeOptions: ['5', '10', '20', '50'],
              className: 'px-2 sm:px-4 py-2',
              size: 'small'
            }}
            onChange={handleTableChange}
            className="rounded-lg overflow-hidden border border-gray-200 shadow-sm"
            scroll={{ x: 800 }}
            size="small"
          />
        </div>
      </div>

      {/* Modal */}
      <Modal
        title={
          <span className="text-lg sm:text-xl font-bold text-gray-800">
            {editingProduct ? 'Edit Product' : 'Create Product'}
          </span>
        }
        open={modalOpen}
        onOk={handleModalSubmit}
        onCancel={handleModalClose}
        width="90%"
        style={{ maxWidth: '600px' }}
        okText={editingProduct ? 'Update' : 'Create'}
        cancelText="Cancel"
        okButtonProps={{
          className: `h-9 sm:h-10 rounded-lg font-semibold border-none text-xs sm:text-sm ${editingProduct
            ? 'bg-blue-500 hover:bg-blue-600'
            : 'bg-green-500 hover:bg-green-600'
            }`
        }}
        cancelButtonProps={{
          className: 'h-9 sm:h-10 rounded-lg font-semibold text-xs sm:text-sm'
        }}
        bodyStyle={{ padding: '16px sm:24px' }}
      >
        <Form
          form={form}
          layout="vertical"
          className="mt-4 space-y-3 sm:space-y-4"
        >
          <Form.Item
            name="product_title"
            label={<span className="font-medium text-gray-700 text-sm sm:text-base">Product Title</span>}
            rules={[{ required: true, message: 'Please input product title!' }]}
          >
            <Input
              placeholder="Enter product title"
              className="rounded-lg h-9 sm:h-10 text-sm sm:text-base"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="product_price"
            label={<span className="font-medium text-gray-700 text-sm sm:text-base">Price</span>}
            rules={[
              { required: true, message: 'Please input product price!' },
              { type: 'number', min: 0, message: 'Price must be greater than 0' }
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="Enter product price"
              formatter={value => `Rp ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
              parser={value => value!.replace(/Rp\s?|(,*)/g, '')}
              className="rounded-lg h-9 sm:h-10 w-full text-sm sm:text-base"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="product_category"
            label={<span className="font-medium text-gray-700 text-sm sm:text-base">Category</span>}
          >
            <Input
              placeholder="Enter product category (optional)"
              className="rounded-lg h-9 sm:h-10 text-sm sm:text-base"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="product_description"
            label={<span className="font-medium text-gray-700 text-sm sm:text-base">Description</span>}
          >
            <TextArea
              rows={3}
              placeholder="Enter product description (optional)"
              className="rounded-lg text-sm sm:text-base"
            />
          </Form.Item>

          <Form.Item
            name="product_image"
            label={<span className="font-medium text-gray-700 text-sm sm:text-base">Image URL</span>}
          >
            <Input
              placeholder="Enter product image URL (optional)"
              className="rounded-lg h-9 sm:h-10 text-sm sm:text-base"
              size="large"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}