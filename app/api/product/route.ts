import { NextResponse } from 'next/server'
import axios from 'axios'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_BASE || 'http://localhost:8001'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const searchParams = url.searchParams
    const queryString = searchParams.toString()
    
    const resp = await axios.get(
      `${BACKEND}/api/web/v1/product${queryString ? `?${queryString}` : ''}`,
      {
        headers: { 'authorization': req.headers.get('authorization') || '' }
      }
    )
    return NextResponse.json(resp.data)
  } catch (err: any) {
    console.error('Proxy GET /api/product error:', err?.message || err)
    return NextResponse.json(
      { is_success: false, error_code: 'PROXY_ERROR' }, 
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const resp = await axios.post(
      `${BACKEND}/api/web/v1/product`,
      body,
      {
        headers: { 'authorization': req.headers.get('authorization') || '' }
      }
    )
    return NextResponse.json(resp.data, { status: resp.status })
  } catch (err: any) {
    console.error('Proxy POST /api/product error:', err?.message || err)
    return NextResponse.json(
      { is_success: false, error_code: 'PROXY_ERROR' }, 
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json()
    const resp = await axios.put(
      `${BACKEND}/api/web/v1/product`,
      body,
      {
        headers: { 'authorization': req.headers.get('authorization') || '' }
      }
    )
    return NextResponse.json(resp.data, { status: resp.status })
  } catch (err: any) {
    console.error('Proxy PUT /api/product error:', err?.message || err)
    return NextResponse.json(
      { is_success: false, error_code: 'PROXY_ERROR' }, 
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  try {
    const url = new URL(req.url)
    const searchParams = url.searchParams
    const queryString = searchParams.toString()
    
    const resp = await axios.delete(
      `${BACKEND}/api/web/v1/product${queryString ? `?${queryString}` : ''}`,
      {
        headers: { 'authorization': req.headers.get('authorization') || '' }
      }
    )
    return NextResponse.json(resp.data, { status: resp.status })
  } catch (err: any) {
    console.error('Proxy DELETE /api/product error:', err?.message || err)
    return NextResponse.json(
      { is_success: false, error_code: 'PROXY_ERROR' }, 
      { status: 500 }
    )
  }
}