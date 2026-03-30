import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { billService } from "../services/billService"
import { MonthlyBill } from "@/types/api.types"
import { toast } from "sonner"

interface UseBillsParams {
  page?: number
  limit?: number
  competence?: string
  status?: string
  clientId?: string
}

export function useBills(params: UseBillsParams = {}) {
  return useQuery({
    queryKey: ["bills", params],
    queryFn: () => billService.list(params),
  })
}

export function useBill(id: string) {
  return useQuery({
    queryKey: ["bill", id],
    queryFn: () => billService.get(id),
    enabled: !!id,
  })
}

export function useGenerateBills() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (competence: string) => billService.generate(competence),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["bills"] })
      toast.success(data.generated + " mensalidades geradas com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao gerar mensalidades")
    },
  })
}

export function useUpdateBillStatus() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: MonthlyBill["status"] }) =>
      billService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] })
      toast.success("Status atualizado com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao atualizar status")
    },
  })
}

export function useMarkBillAsPaid() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, paidAt }: { id: string; paidAt: string }) =>
      billService.markAsPaid(id, paidAt),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] })
      toast.success("Mensalidade marcada como paga!")
    },
    onError: () => {
      toast.error("Erro ao marcar como paga")
    },
  })
}

export function useSendBill() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => billService.send(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bills"] })
      toast.success("Mensalidade enviada com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao enviar mensalidade")
    },
  })
}
