'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../../context/AuthContext'
import { Form, Input, Button, Typography, Card, message } from 'antd'
import { UserOutlined, LockOutlined, LoginOutlined, EyeInvisibleOutlined, EyeTwoTone } from '@ant-design/icons'

const { Title, Text } = Typography

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const onFinish = async (values: any) => {
    try {
      setLoading(true)
      await signInWithEmailAndPassword(auth, values.email, values.password)
      message.success('Login successful!')
      router.push('/dashboard')
    } catch (error: any) {
      message.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-2xl sm:-top-40 sm:-right-32 sm:w-80 sm:h-80 sm:blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-white/10 rounded-full blur-2xl sm:-bottom-40 sm:-left-32 sm:w-80 sm:h-80 sm:blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full blur-2xl sm:w-96 sm:h-96 sm:blur-3xl"></div>
      </div>

      {/* Main Content */}
      <div className="relative flex justify-center items-center min-h-screen p-3 sm:p-4 md:p-6 lg:p-8">
        <Card
          className="w-full max-w-xs sm:max-w-sm md:max-w-md rounded-2xl sm:rounded-3xl shadow-xl border-none backdrop-blur-sm bg-white/95 hover:bg-white/100 transition-all duration-300 hover:shadow-2xl"
          bodyStyle={{ 
            padding: '1.5rem 1.25rem',
            paddingTop: '2rem'
          }}
        >
          <div className="text-center mb-6 sm:mb-8">
            <div className="relative inline-block mb-4 sm:mb-6">
              <div className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 transition-all duration-300 transform hover:-translate-y-0.5">
                <LoginOutlined className="text-xl sm:text-2xl md:text-3xl text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
            </div>
            <Title 
              level={3} 
              className="!m-0 !mb-1 sm:!mb-2 text-gray-900 font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent text-lg sm:text-xl md:text-2xl"
            >
              Welcome Back
            </Title>
            <Text type="secondary" className="text-xs sm:text-sm text-gray-600 font-medium">
              Sign in to continue
            </Text>
          </div>

          <Form 
            onFinish={onFinish} 
            layout="vertical" 
            size="middle"
            className="space-y-4 sm:space-y-6"
          >
            <Form.Item
              name="email"
              label={<span className="font-medium text-gray-700 text-xs sm:text-sm">Email Address</span>}
              rules={[
                { required: true, message: 'Please input your email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
              className="!mb-3 sm:!mb-4"
            >
              <Input
                prefix={<UserOutlined className="text-indigo-500 !mr-2 text-xs sm:text-sm" />}
                placeholder="Enter your email"
                className="rounded-lg sm:rounded-xl h-10 sm:h-12 border-gray-300 hover:border-indigo-400 focus:border-indigo-500 transition-colors duration-200 shadow-sm text-xs sm:text-sm"
              />
            </Form.Item>

            <Form.Item
              name="password"
              label={<span className="font-medium text-gray-700 text-xs sm:text-sm">Password</span>}
              rules={[{ required: true, message: 'Please input your password!' }]}
              className="!mb-2"
            >
              <Input.Password
                prefix={<LockOutlined className="text-indigo-500 !mr-2 text-xs sm:text-sm" />}
                placeholder="Enter your password"
                className="rounded-lg sm:rounded-xl h-10 sm:h-12 border-gray-300 hover:border-indigo-400 focus:border-indigo-500 transition-colors duration-200 shadow-sm text-xs sm:text-sm"
                iconRender={(visible) => (visible ? <EyeTwoTone className="text-xs" /> : <EyeInvisibleOutlined className="text-xs" />)}
              />
            </Form.Item>

            <div className="text-right mb-4 sm:mb-6">
              <a 
                href="#" 
                className="text-xs sm:text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors duration-200"
              >
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              block
              size="large"
              className="h-10 sm:h-12 rounded-lg sm:rounded-xl font-semibold text-sm sm:text-base border-none transition-all duration-300 bg-gradient-to-r from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/40 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-100 active:translate-y-0"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>
          </Form>

        </Card>
      </div>

      <div className="sm:hidden absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/10 to-transparent"></div>
    </div>
  )
}
