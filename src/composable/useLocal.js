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
const stripHtml = (html = '') => String(html)
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<\/(p|li)>/gi, '\n')
  .replace(/<[^>]+>/g, '')
  .replace(/\r/g, '')
  .trim()

export function useLocal() {
  const locals = ref([])       
  const loading = ref(false)
  const error = ref(null)

  const normalize = (rawList) => {
    return (rawList || []).map((r) => {
    const images = arr(r.images || r.image || r.files)
        .map(getImageUrl)
        .filter(Boolean)
        .map(toAbs)

      const description = r.description || r.desc || ''
      const descriptionText = /<\/?[a-z]/i.test(description) ? stripHtml(description) : String(description)

      return {
        id: r.id || r._id,
        title: r.title || r.name,            
        slug: r.slug,
        address: r.address || r.location || '',
        description,                          
        descriptionText,                     
        images,                     
        image: images[0] || '',                               
        category: r.category || r.type || null,
        distance: r.distance || null,        
        opening_hours: r.opening_hours || r.hours || null,
        url: r.url || (r.slug ? `/local/${r.slug}` : null),
      }
    })
  }

  const extract = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.locals)) return data.locals        
    if (Array.isArray(data?.local)) return data.local          
    if (Array.isArray(data?.places)) return data.places
    if (data && typeof data === 'object') return Object.values(data)
    return []
  }

  const fetchLocal = async () => {
    loading.value = true
    error.value = null
    try {
      console.log('[local] GET /local via', api.defaults.baseURL)
      const res = await api.get('/local')
      locals.value = normalize(extract(res.data))
      console.log('[local] normalized:', locals.value)
    } catch (e) {
      console.error('[local] error:', e)
      error.value = e?.message || 'Failed to load local places'
      locals.value = []
    } finally {
      loading.value = false
    }
  }

  return { locals, loading, error, fetchLocal }
}
