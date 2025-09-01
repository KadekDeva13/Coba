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


export function useDining() {
  const dining = ref([])
  const loading = ref(false)
  const error = ref(null)

  const normalize = (rawList) => {
    return (rawList || []).map(d => {
        const images = arr(d.images || d.image || d.files)
        .map(getImageUrl)
        .filter(Boolean)
        .map(toAbs)

      const items = Array.isArray(d.item) ? d.item.map((it)=>({
        text: it.item_name || '',
        icon: it.svg || '',
      })) : []
      const schedules = (d.schedule || d.schedules || []).map(s => ({
        title: s.title || '',
        description: s.description || '',
        time: s.time || '',
      }))

      return {
        id: d.id || d._id,
        title: d.title || d.name,       
        slug: d.slug,
        description: d.description || '',
        images,                     
        image: images[0] || '',
        items,                          
        schedules,                     
      }
    })
  }

  const extract = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.dining)) return data.dining
    if (data && typeof data === 'object') return Object.values(data)
    return []
  }

  const fetchDining = async () => {
    loading.value = true
    error.value = null
    try {
      console.log('[dining] GET /dining via', api.defaults.baseURL)
      const res = await api.get('/dining')
      dining.value = normalize(extract(res.data))
      console.log('[dining] normalized:', dining.value)
    } catch (e) {
      console.error('[dining] error:', e)
      error.value = e?.message || 'Failed to load dining'
      dining.value = []
    } finally {
      loading.value = false
    }
  }

  return { dining, loading, error, fetchDining }
}
