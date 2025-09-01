import { ref } from 'vue'
import api from '@/utils/axios'

const API_ASSET_BASE = 'https://hie-sunset.mindimedia.net/api/v1'

const toAbs = (url) => {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return `${API_ASSET_BASE.replace(/\/$/, '')}/${String(url).replace(/^\//, '')}`
}
const arr = (v) => Array.isArray(v) ? v : (v ? [v] : [])
const getImageUrl = (v) => (typeof v === 'string' ? v : (v?.path || v?.url || v?.src || ''))
const stripHtml = (html = '') =>
  String(html)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|div|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const safeGet = (path, config = {}) =>
  api.get(path, { validateStatus: () => true, ...config }).then(
    (r) => r,
    () => null
  )
const parseBtn = (v) => {
  if (!v) return null
  if (typeof v === 'object') return v
  try { return JSON.parse(v) } catch { return null }
}

export function useOffers () {
  const offers = ref([])
  const loading = ref(false)
  const error = ref(null)

  const extract = (payload) => {
    const base = (payload && typeof payload === 'object' && 'data' in payload)
      ? payload.data
      : payload
    if (Array.isArray(base)) return base
    if (base && typeof base === 'object') return [base]
    return []
  }

  const normalize = (list = []) => list.map((o, i) => {
    const images = arr(o.images || o.image || o.files)
      .map(getImageUrl)
      .filter(Boolean)
      .map(toAbs)

    const excerptHtml = o.excerpt || o.excerpt_html || ''
    const descriptionHtml = o.description || o.description_html || ''

    const btn = parseBtn(o.button_config)

    return {
      id: o.id || o._id || o.slug || `offer-${i}`,
      title: o.title || o.name || '',
      slug: o.slug || '',                  
      type: o.type || null,
      url: o.url || null,

      images,
      image: images[0] || '',
      cover: images[0] || null,

      excerptHtml,
      excerptText: stripHtml(excerptHtml),
      descriptionHtml,
      descriptionText: stripHtml(descriptionHtml),
      validFrom: o.valid_from || o.start_date || null,
      validTo: o.valid_to || o.end_date || null,
      button: btn,                        
    }
  })

  const fetchOffers = async () => {
    loading.value = true
    error.value = null

    const res = await safeGet('/offers')
    const ok = !!res && res.status >= 200 && res.status < 300

    offers.value = ok ? normalize(extract(res.data)) : []
    error.value = ok ? null : (res ? `HTTP ${res.status}` : 'Network error')

    loading.value = false
  }

  const fetchOfferBySlug = async (slug) => {
    const s = String(slug || '').trim()
    if (!s) return null

    const res = await safeGet(`/offers/${encodeURIComponent(s)}`)
    const ok = !!res && res.status >= 200 && res.status < 300
    if (!ok) return null

    const list = normalize(extract(res.data))
    return list[0] || null
  }

  return { offers, loading, error, fetchOffers, fetchOfferBySlug }
}
