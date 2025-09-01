import axios from 'axios'

const baseURL = import.meta.env.VITE_API_BASE_URL || 'https://hie-sunset.mindimedia.net/api/v1'

const api = axios.create({
  baseURL,
  headers: {
    Accept: 'application/json',        
    'Content-Type': 'application/json'
  },
  withCredentials: false
})

export default api
