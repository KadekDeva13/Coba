import { ref } from 'vue'
import api from '@/utils/axios'

const API_ASSET_BASE = 'https://hie-sunset.mindimedia.net/api/v1'
const toAbs = (url) => {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return `${API_ASSET_BASE.replace(/\/$/, '')}/${String(url).replace(/^\//,'')}`
}
const arr = (v) => Array.isArray(v) ? v : (v ? [v] : [])
const getImageUrl = (v) => {
  if (!v) return ''
  if (typeof v === 'string') return v
  return v.path || v.url || v.src || ''
}

export function useGallery() {
  const categories = ref([])   
  const loading = ref(false)
  const error = ref(null)

  const normalize = (list) => {
    return (list || []).map(r => ({
      id: r.id || r._id,
      title: r.title || r.name,     
      slug: (r.slug || r.title || '').toString().trim().toLowerCase(), 
      images: arr(r.images || r.image || r.files)
        .map(getImageUrl)
        .filter(Boolean)
        .map(toAbs),
      count: arr(r.images || r.files || r.image).length
    }))
  }

  const extract = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.categories)) return data.categories
    if (Array.isArray(data?.gallery)) return data.gallery
    if (data && typeof data === 'object') return Object.values(data)
    return []
  }

  const fetchGallery = async () => {
    loading.value = true
    error.value = null
    try {
      console.log('[gallery] GET /gallery via', api.defaults.baseURL)
      const res = await api.get('/gallery')
      categories.value = normalize(extract(res.data))
      console.log('[gallery] categories:', categories.value)
    } catch (e) {
      console.error('[gallery] error:', e)
      error.value = e?.message || 'Failed to load gallery'
      categories.value = []
    } finally {
      loading.value = false
    }
  }

  return { categories, loading, error, fetchGallery }
}
