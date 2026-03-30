import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { clientService } from "../services/clientService"
import { Client } from "@/types/api.types"
import { toast } from "sonner"

interface UseClientsParams {
  page?: number
  limit?: number
  search?: string
  taxRegime?: string
}

export function useClients(params: UseClientsParams = {}) {
  return useQuery({
    queryKey: ["clients", params],
    queryFn: () => clientService.list(params),
  })
}

export function useClient(id: string) {
  return useQuery({
    queryKey: ["client", id],
    queryFn: () => clientService.get(id),
    enabled: !!id,
  })
}

export function useCreateClient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<Client>) => clientService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] })
      toast.success("Cliente criado com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao criar cliente")
    },
  })
}

export function useUpdateClient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Client> }) =>
      clientService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] })
      toast.success("Cliente atualizado com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao atualizar cliente")
    },
  })
}

export function useDeleteClient() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => clientService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] })
      toast.success("Cliente excluido com sucesso!")
    },
    onError: () => {
      toast.error("Erro ao excluir cliente")
    },
  })
}
