export interface Client {
  id: string
  code: string
  name: string
  tradeName?: string
  taxRegime: 'SIMPLES' | 'LUCRO_PRESUMIDO' | 'LUCRO_REAL' | 'CEI' | 'MEI' | 'DOMESTICO'
  activity?: string
  parentId?: string
  isActive: boolean
  contact: {
    email?: string
    phone?: string
    whatsapp?: string
  }
  billing: {
    dueDay: number
    channel: 'EMAIL' | 'WHATSAPP' | 'PLATFORM'
    baseAmount: number
    employeeRate: number
    employeeCount: number
    itrAmount: number
    dasAmount: number
    inssReceiptAmount: number
    fgtsReceiptAmount: number
    miscAmount: number
    adjustmentIndex: number
  }
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface MonthlyBill {
  id: string
  clientId: string
  clientName?: string
  clientCode?: string
  competence: string
  dueDate: string
  amounts: {
    base: number
    employees: number
    itr: number
    das: number
    inssReceipt: number
    fgtsReceipt: number
    misc: number
    occasionalServices: number
    total: number
  }
  status: 'PENDING' | 'SENT' | 'PAID' | 'OVERDUE' | 'CANCELLED'
  sentAt?: string
  paidAt?: string
  createdAt: string
}

export interface OccasionalService {
  id: string
  clientId: string
  clientName?: string
  clientCode?: string
  serviceDate: string
  sector: 'MASSON' | 'MS_GESTOR'
  services: {
    dae: number
    das: number
    fgts: number
    inss: number
    nf: number
    diffRate: number
    darfIR: number
    other?: string
  }
  amount: number
  createdAt: string
}

export interface User {
  id: string
  email: string
  name: string
  role: 'ADMIN' | 'OPERATOR' | 'VIEWER'
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
