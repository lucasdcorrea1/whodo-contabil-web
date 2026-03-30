import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { serviceService } from "../services/serviceService"
import { OccasionalService } from "@/types/api.types"
import { toast } from "sonner"

interface UseServicesParams {
  page?: number
  limit?: number
  clientId?: string
  sector?: string
  startDate?: string
  endDate?: string
}

export function useServices(params: UseServicesParams = {}) {
  return useQuery({
    queryKey: ["services", params],
    queryFn: () => serviceService.list(params),
  })
}

export function useService(id: string) {
  return useQuery({
    queryKey: ["service", id],
    queryFn: () => serviceService.get(id),
    enabled: !!id,
  })
}

export function useCreateService() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<OccasionalService>) => serviceService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] })
      toast.success("Servico registrado com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao registrar servico")
    },
  })
}

export function useUpdateService() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<OccasionalService> }) =>
      serviceService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] })
      toast.success("Servico atualizado com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao atualizar servico")
    },
  })
}

export function useDeleteService() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => serviceService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] })
      toast.success("Servico excluido com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao excluir servico")
    },
  })
}
