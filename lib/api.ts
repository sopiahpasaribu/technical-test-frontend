import axios from 'axios'

const BASE_URL = 'http://localhost:8001/api/web/v1/product'

export async function getProduct(token: string, id: string) {
  const res = await axios.get(`${BASE_URL}?product_id=${id}`, {
    headers: { Authorization: token }
  })
  if (!res.data?.is_success) throw new Error(res.data?.error_code || 'FAILED_TO_FETCH_PRODUCT')
  return res.data.data
}

export async function createOrUpdateProduct(token: string, product: any) {
  const res = await axios.post(BASE_URL, product, {
    headers: { Authorization: token }
  })
  if (!res.data?.is_success) throw new Error(res.data?.error_code || 'FAILED_TO_SAVE_PRODUCT')
  return res.data.data
}


export async function deleteProduct(token: string, id: string) {
  const res = await axios.delete(`${BASE_URL}?product_id=${id}`, {
    headers: { Authorization: token }
  })
  if (!res.data?.is_success) throw new Error(res.data?.error_code || 'FAILED_TO_DELETE_PRODUCT')
  return res.data.data
}
