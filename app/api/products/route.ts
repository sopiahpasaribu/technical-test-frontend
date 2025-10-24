
import { NextResponse } from 'next/server'
import axios from 'axios'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_BASE || 'http://localhost:8001'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const searchParams = url.searchParams
    
    const queryString = searchParams.toString()
    
    const resp = await axios.get(
      `${BACKEND}/api/web/v1/products${queryString ? `?${queryString}` : ''}`,
      {
        headers: {
          'authorization': req.headers.get('authorization') || ''
        }
      }
    )

    return NextResponse.json(resp.data)
  } catch (err: any) {
    console.error('Proxy /api/products error:', err?.message || err)
    return NextResponse.json(
      { 
        is_success: false, 
        error_code: 'PROXY_ERROR',
        data: null,
        pagination: null
      }, 
      { status: 500 }
    )
  }
}