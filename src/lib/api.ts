import axios from "axios"
import { toast } from "sonner"

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8091/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Erro ao processar requisicao"
    const url = error.config?.url || ""

    // Não mostra erro nem redireciona para chamadas de auth/me (checkAuth)
    if (url.includes("/auth/me")) {
      return Promise.reject(error)
    }

    if (error.response?.status === 401) {
      localStorage.removeItem("token")
      if (!window.location.pathname.includes("/login")) {
        window.location.href = "/login"
        toast.error("Sessao expirada. Faca login novamente.")
      }
    } else if (error.response?.status === 403) {
      toast.error("Voce nao tem permissao para realizar esta acao.")
    } else if (error.response?.status === 404) {
      // Não mostra toast para 404 em algumas rotas
      if (!url.includes("/dashboard")) {
        toast.error("Recurso nao encontrado.")
      }
    } else if (error.response?.status >= 500) {
      toast.error("Erro interno do servidor. Tente novamente mais tarde.")
    } else if (error.response?.status !== 401) {
      toast.error(message)
    }

    return Promise.reject(error)
  }
)

// API helper types
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  code?: string
  errors?: Record<string, string[]>
}
