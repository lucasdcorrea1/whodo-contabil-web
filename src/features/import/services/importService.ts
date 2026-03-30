import { api } from "@/lib/api"

export interface ImportResult {
  totalRows: number
  imported: number
  updated: number
  errors: number
  errorList?: ImportError[]
}

export interface ImportError {
  row: number
  field?: string
  message: string
}

export interface ClientImportRow {
  rowNumber: number
  sequence: string
  name: string
  taxRegime: string
  activity: string
  baseAmount: number
  employeeCount: number
  employeeRate: number
  employeeTotal: number
  itrAmount: number
  miscAmount: number
  adjustmentIndex: number
  dasAmount: number
  inssReceiptAmount: number
  fgtsReceiptAmount: number
  total: number
  dueDay: number
  channel: string
  code: string
  notes: string
}

export interface ServiceImportRow {
  rowNumber: number
  date: string
  code: string
  companyName: string
  other: string
  dae: number
  das: number
  fgts: number
  inss: number
  nf: string
  diffRate: number
  darfIR: number
  sector: string
}

export interface ImportPreviewResponse {
  fileName: string
  totalRows: number
  validRows: number
  invalidRows: number
  clients?: ClientImportRow[]
  services?: ServiceImportRow[]
  errors?: ImportError[]
}

export const importService = {
  // Preview de importação de clientes
  async previewClients(file: File): Promise<ImportPreviewResponse> {
    const formData = new FormData()
    formData.append("file", file)

    const response = await api.post("/import/clients/preview", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },

  // Importar clientes
  async importClients(file: File): Promise<ImportResult> {
    const formData = new FormData()
    formData.append("file", file)

    const response = await api.post("/import/clients", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },

  // Preview de importação de serviços
  async previewServices(file: File): Promise<ImportPreviewResponse> {
    const formData = new FormData()
    formData.append("file", file)

    const response = await api.post("/import/services/preview", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },

  // Importar serviços
  async importServices(file: File): Promise<ImportResult> {
    const formData = new FormData()
    formData.append("file", file)

    const response = await api.post("/import/services", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
    return response.data
  },
}
