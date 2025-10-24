'use client'

import { Row, Col } from 'antd'
import { 
  DollarOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  TrophyOutlined,
  RiseOutlined,
  FallOutlined
} from '@ant-design/icons'
import { Line, Column } from '@ant-design/plots'
import { Avatar } from 'antd'
import { Typography } from 'antd'

const { Title, Text } = Typography

export default function DashboardPage() {
  const stats = [
    {
      title: 'Total Revenue',
      value: 125840,
      prefix: '$',
      suffix: '',
      trend: 12.5,
      trendUp: true,
      icon: <DollarOutlined />,
      bg: 'from-emerald-400 to-cyan-500'
    },
    {
      title: 'Total Orders',
      value: 2845,
      prefix: '',
      suffix: '',
      trend: 8.2,
      trendUp: true,
      icon: <ShoppingCartOutlined />,
      bg: 'from-amber-400 to-orange-500'
    },
    {
      title: 'Active Users',
      value: 1289,
      prefix: '',
      suffix: '',
      trend: -3.1,
      trendUp: false,
      icon: <UserOutlined />,
      bg: 'from-rose-400 to-pink-500'
    },
    {
      title: 'Conversion Rate',
      value: 24.8,
      prefix: '',
      suffix: '%',
      trend: 5.7,
      trendUp: true,
      icon: <TrophyOutlined />,
      bg: 'from-violet-400 to-purple-500'
    }
  ]

  const revenueData = [
    { month: 'Jan', value: 8500 },
    { month: 'Feb', value: 9200 },
    { month: 'Mar', value: 11000 },
    { month: 'Apr', value: 10500 },
    { month: 'May', value: 12800 },
    { month: 'Jun', value: 13500 },
    { month: 'Jul', value: 15200 }
  ]

  const revenueConfig = {
    data: revenueData,
    xField: 'month',
    yField: 'value',
    smooth: true,
    color: '#10b981', // Emerald green
    lineStyle: { lineWidth: 3 },
    point: {
      size: 5,
      shape: 'circle',
      style: { fill: '#f59e0b', stroke: '#10b981', lineWidth: 2 }
    },
    tooltip: { showMarkers: true },
    areaStyle: { fill: 'l(270) 0:#ffffff 0.5:#f59e0b 1:#10b981', fillOpacity: 0.3 }
  }

  const categorySales = [
    { category: 'Electronics', sales: 3200 },
    { category: 'Fashion', sales: 2800 },
    { category: 'Home & Garden', sales: 2100 },
    { category: 'Sports', sales: 1800 },
    { category: 'Books', sales: 1400 }
  ]

  const categoryConfig = {
    data: categorySales,
    xField: 'category',
    yField: 'sales',
    color: ({ category }: any) => {
      const colors: any = {
        'Electronics': '#8b5cf6', // Violet
        'Fashion': '#ec4899',     // Pink
        'Home & Garden': '#10b981', // Emerald
        'Sports': '#f59e0b',      // Amber
        'Books': '#3b82f6'        // Blue
      }
      return colors[category]
    },
    columnStyle: { radius: [8, 8, 0, 0] }
  }

  const recentActivities = [
    { user: 'John Doe', action: 'purchased iPhone 15 Pro', time: '2 mins ago', avatar: 'J', color: 'bg-violet-500' },
    { user: 'Sarah Smith', action: 'added Smart Watch to cart', time: '5 mins ago', avatar: 'S', color: 'bg-pink-500' },
    { user: 'Mike Johnson', action: 'left a 5-star review', time: '12 mins ago', avatar: 'M', color: 'bg-emerald-500' },
    { user: 'Emma Wilson', action: 'purchased Nike Air Max', time: '18 mins ago', avatar: 'E', color: 'bg-amber-500' },
    { user: 'Tom Brown', action: 'subscribed to newsletter', time: '25 mins ago', avatar: 'T', color: 'bg-blue-500' }
  ]

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <Title level={2} className="mb-6 text-gray-800">Dashboard Overview</Title>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`bg-gradient-to-br ${stat.bg} rounded-xl p-4 shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1`}
          >
            <div className="flex justify-between items-start">
              <div>
                <Text className="text-white text-sm font-medium">{stat.title}</Text>
                <div className="mt-2">
                  <div className="text-white text-2xl font-bold">
                    {stat.prefix}{stat.value.toLocaleString()}{stat.suffix}
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-1 text-xs">
                  {stat.trendUp ? (
                    <RiseOutlined className="text-emerald-200" />
                  ) : (
                    <FallOutlined className="text-rose-200" />
                  )}
                  <Text className={stat.trendUp ? 'text-emerald-200' : 'text-rose-200'}>
                    {Math.abs(stat.trend)}% from last month
                  </Text>
                </div>
              </div>
              <div className="text-white text-3xl bg-white/20 p-2 rounded-lg">
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Revenue Trend</h3>
          <Line {...revenueConfig} height={300} />
        </div>
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Sales by Category</h3>
          <Column {...categoryConfig} height={300} />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h3 className="text-lg font-semibold mb-4 text-gray-800">Recent Activities</h3>
        <div className="flex flex-col gap-4">
          {recentActivities.map((activity, index) => (
            <div key={index} className="flex gap-3 items-start p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <Avatar className={`${activity.color} flex-shrink-0 text-white`}>
                {activity.avatar}
              </Avatar>
              <div className="flex-1 min-w-0">
                <Text strong className="block text-sm text-gray-800">{activity.user}</Text>
                <Text type="secondary" className="block text-xs break-words">{activity.action}</Text>
                <Text type="secondary" className="text-[10px]">{activity.time}</Text>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}