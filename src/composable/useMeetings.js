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

export function useMeetings() {
  const meetings = ref([])
  const loading = ref(false)
  const error = ref(null)

const pickText = (o) =>
  (o?.item ?? o?.item_name ?? o?.name ?? o?.title ?? o?.text ?? o?.label ?? o?.value ?? '')
    .toString()
    .trim();

const normalize = (list = []) => list.map(r => {
  const images = arr(r.images || r.image || r.files)
    .map(getImageUrl).filter(Boolean).map(toAbs);

  const items = Array.isArray(r.item)
    ? r.item.map(it => ({
        text: pickText(it),                
        icon: (it.svg ?? it.icon ?? '').toString().trim(),
      }))
    : [];

  return {
    id: r.id || r._id,
    title: r.title || r.name || '',
    slug: r.slug || '',
    description: r.description || '',
    images,
    image: images[0] || '',
    items,                                   
  };
});


  const extract = (data) => {
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.data)) return data.data
    if (Array.isArray(data?.meeting)) return data.meeting     
    if (Array.isArray(data?.meetings)) return data.meetings    
    if (data && typeof data === 'object') {
      const vals = Object.values(data).filter(Boolean)
      const firstArr = vals.find(v => Array.isArray(v))
      if (Array.isArray(firstArr)) return firstArr
      if (vals.length && vals.every(v => typeof v === 'object')) return vals
    }
    return []
  }

  const fetchMeetings = async () => {
    loading.value = true
    error.value = null
    try {
      console.log('[meetings] GET /meeting via', api.defaults.baseURL)
      const res = await api.get('/meeting')                    
      const raw = extract(res.data)
      console.log('[meetings] extracted length:', raw.length)
      meetings.value = normalize(raw)
      console.log('[meetings] normalized:', meetings.value)
    } catch (e) {
      console.error('[meetings] error:', e)
      error.value = e?.message || 'Failed to load meetings'
      meetings.value = []
    } finally {
      loading.value = false
    }
  }

  return { meetings, loading, error, fetchMeetings }
}
