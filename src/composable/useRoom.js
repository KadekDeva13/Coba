import { ref } from 'vue'
import api from '@/utils/axios'

const API_ASSET_BASE = 'https://hie-sunset.mindimedia.net/api/v1'

const toAbs = (url) => {
  if (!url) return ''
  if (/^https?:\/\//i.test(url)) return url
  return `${API_ASSET_BASE.replace(/\/$/, '')}/${String(url).replace(/^\//, '')}`
}
const arr = (v) => Array.isArray(v) ? v : (v ? [v] : [])
const stripHtml = (html = '') =>
  String(html)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|li|div|h\d)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

const asIcon = (v) => {
  if (!v) return ''
  if (typeof v === 'string' && v.trim().startsWith('<svg')) return v
  return toAbs(v)
}

const safeGet = (path, config = {}) =>
  api.get(path, { validateStatus: () => true, ...config }).then(
    r => r,
    () => null 
  )

export function useRooms() {
  const rooms = ref([])
  const loading = ref(false)
  const error = ref(null)

  const normalize = (rawList = []) => rawList.map(r => {
    const images = arr(r.images || r.image || r.files)
      .map(v => (typeof v === 'string' ? v : (v?.path || v?.url || v?.src || '')))
      .filter(Boolean)
      .map(toAbs)

    const facs = []
    if (r['bed type'] || r.bed_type) facs.push(r['bed type'] || r.bed_type)
    if (r.size)                       facs.push(r.size)
    if (r.view)                       facs.push(r.view)

    const amenities = (r.amenities || []).map(a => ({
      text: a.text || a.item || '',
      icon: asIcon(a['SVG Icon'] || a.svg || a.svg_icon)
    }))

    const facilities = (r.facilities || []).map(f => ({
      text: f.item || f.text || '',
      icon: asIcon(f['SVG Icon'] || f.svg || f.svg_icon)
    }))

    const excerptHtml = r.excerpt || r.excerpt_html || ''
    const descriptionHtml = r.description || r.description_html || ''

    return {
      id: r.id || r._id,
      title: r.title || r.name || '',
      slug: r.slug || '',
      excerpt: stripHtml(excerptHtml),
      excerptHtml,
      description: stripHtml(descriptionHtml),
      descriptionHtml,
      size: r.size || '',
      bed: r['bed type'] || r.bed_type || '',
      view: r.view || '',
      images,
      image: images[0] || '',
      facilitiesShort: facs.filter(Boolean).slice(0, 3),
      amenities,
      facilities,
      bookUrl: r['Book url'] || r.book_url || null,
    }
  })

  const extract = (payload) => {
      const base = (payload && typeof payload === 'object' && 'data' in payload)
      ? payload.data
      : payload

    if (Array.isArray(base)) return base
    if (base && typeof base === 'object') return [base]
    return []
  }

  const fetchRooms = async () => {
    loading.value = true
    error.value = null

    const res = await safeGet('/rooms')
    const ok = !!res && res.status >= 200 && res.status < 300

    rooms.value = ok ? normalize(extract(res.data)) : []
    error.value = ok ? null : (res ? `HTTP ${res.status}` : 'Network error')

    loading.value = false
  }

  const fetchRoomBySlug = async (slug) => {
    const s = String(slug || '').trim()
    if (!s) return null

    const resDetail = await safeGet(`/rooms/${encodeURIComponent(s)}`)
    const ok = !!resDetail && resDetail.status >= 200 && resDetail.status < 300
    if (!ok) return null

    const list = normalize(extract(resDetail.data))
    return list[0] || null
  }

  return { rooms, loading, error, fetchRooms, fetchRoomBySlug }
}
