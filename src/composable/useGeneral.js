import { ref } from 'vue'
import api from '@/utils/axios'

export const general = ref(null)
export const loading = ref(false)
export const error = ref(null)
let inflight = null

function normalize(raw = {}) {
  let sm = raw.social_media
  if (typeof sm === 'string') {
    try { sm = JSON.parse(sm) } catch { /*  */ }
  }
  return {
    title: raw.title ?? '',
    bookUrl: raw.book_url ?? '',
    address: raw.address ?? '',
    phone: raw.phone ?? '',
    mail: raw.mail ?? '',
    socials: {
      facebook: sm?.facebook ?? '',
      instagram: sm?.instagram ?? '',
      x: sm?.x ?? sm?.twitter ?? '',
      youtube: sm?.youtube ?? '',
      tiktok: sm?.tiktok ?? '',
      reservationPhone: sm?.reservation_phone ?? '',
      frontdeskPhone: sm?.frontdesk_phone ?? '',
    },
  }
}

export async function fetchGeneral() {
  if (general.value || inflight) return inflight
  loading.value = true
  error.value = null
  inflight = api.get('/general')
    .then(res => {
      const data = res?.data?.data ?? res?.data ?? {}
      general.value = normalize(data || {})
    })
    .catch(err => {
      error.value = err?.message || 'Failed to load general'
    })
    .finally(() => {
      loading.value = false
      inflight = null
    })
  return inflight
}

export function useGeneral() {
  return { general, loading, error, fetchGeneral }
}
