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

function stripHtml(html = '') {
  if (!html) return ''
  const withNewlines = String(html)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n')
    .replace(/<\/li>/gi, '\n')
  return withNewlines.replace(/<[^>]+>/g, '').replace(/\r/g, '').trim()
}

function extractBulletsFromHtml(html = '') {
  const items = []
  const regex = /<li[^>]*>(.*?)<\/li>/gims
  let m
  while ((m = regex.exec(html)) !== null) {
    const text = stripHtml(m[1]).trim()
    if (text) items.push(text)
  }
  return items
}

function parseDescription(desc) {
  if (!desc) return { text: '', hours: null, bullets: [] }

  const isHtml = /<\/?[a-z][\s\S]*>/i.test(desc)
  const plain = isHtml ? stripHtml(desc) : String(desc)

  let hours = null
  const lines = plain.split('\n').map(s => s.trim()).filter(Boolean)
  for (const L of lines) {
    const m = /hours?\s+of\s+operation\s*:\s*(.+)$/i.exec(L)
    if (m) { hours = m[1].trim(); break }
  }

  let bullets = []
  if (isHtml) bullets = extractBulletsFromHtml(desc)
  if (!bullets.length) {
    bullets = lines
      .filter(l => /^[-*•]\s+/.test(l))
      .map(l => l.replace(/^[-*•]\s+/, '').trim())
  }

  const text = lines
    .filter(l => !/^[-*•]\s+/.test(l) && !/hours?\s+of\s+operation\s*:/i.test(l))
    .join('\n')
    .trim()

  return { text, hours, bullets }
}

export function useFacilities() {
  const facilities = ref([])
  const loading = ref(false)
  const error = ref(null)

  const normalize = (rawList) => {
    return (rawList || []).map(r => {
        const images = arr(r.images || r.image || r.files)
        .map(getImageUrl)
        .filter(Boolean)
        .map(toAbs)
      const description = r.description || r.desc || ''
      const { text, hours, bullets } = parseDescription(description)

      return {
        id: r.id || r._id,
        title: r.title || r.name,             
        slug: r.slug,                          
        type: r.type || r.category || 'Hotel Facilities',
        excerpt: r.excerpt || r.summary || null,
        description,                        
        descriptionText: text,                 
        hours,                                
        bullets,                             
        images,                     
        image: images[0] || '',                     
        featuresShort: bullets.slice(0, 4),
      }
    })
  }

  const extract = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.facilities)) return data.facilities
    if (data && typeof data === 'object') return Object.values(data)
    return []
  }

  const fetchFacilities = async () => {
    loading.value = true
    error.value = null
    try {
      console.log('[facilities] GET /facilities via', api.defaults.baseURL)
      const res = await api.get('/facilities')
      facilities.value = normalize(extract(res.data))
      console.log('[facilities] normalized:', facilities.value)
    } catch (e) {
      console.error('[facilities] error:', e)
      error.value = e?.message || 'Failed to load facilities'
      facilities.value = []
    } finally {
      loading.value = false
    }
  }
  return { facilities, loading, error, fetchFacilities}
}
