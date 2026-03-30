import { useState } from "react"
import { useServices, useCreateService, useUpdateService, useDeleteService } from "@/features/services/hooks/useServices"
import { useClients } from "@/features/clients/hooks/useClients"
import { ServiceList } from "@/features/services/components/ServiceList"
import { ServiceForm } from "@/features/services/components/ServiceForm"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Plus } from "lucide-react"
import { OccasionalService } from "@/types/api.types"

const sectorOptions = [
  { value: "all", label: "Todos os Setores" },
  { value: "MASSON", label: "Masson" },
  { value: "MS_GESTOR", label: "MS Gestor" },
]

export function ServicesPage() {
  const [page, setPage] = useState(1)
  const [sector, setSector] = useState("all")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<OccasionalService | null>(null)
  const [serviceToDelete, setServiceToDelete] = useState<OccasionalService | null>(null)

  const { data, isLoading } = useServices({
    page,
    limit: 20,
    sector: sector !== "all" ? sector : undefined,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
  })

  const { data: clientsData } = useClients({ limit: 1000 })

  const createService = useCreateService()
  const updateService = useUpdateService()
  const deleteService = useDeleteService()

  const handleEdit = (service: OccasionalService) => {
    setSelectedService(service)
    setIsFormOpen(true)
  }

  const handleDelete = (service: OccasionalService) => {
    setServiceToDelete(service)
  }

  const confirmDelete = () => {
    if (serviceToDelete) {
      deleteService.mutate(serviceToDelete.id, {
        onSuccess: () => setServiceToDelete(null),
      })
    }
  }

  const handleFormSubmit = (data: Partial<OccasionalService>) => {
    if (selectedService) {
      updateService.mutate(
        { id: selectedService.id, data },
        { onSuccess: () => { setIsFormOpen(false); setSelectedService(null) } }
      )
    } else {
      createService.mutate(data, {
        onSuccess: () => { setIsFormOpen(false) },
      })
    }
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setSelectedService(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Servicos Eventuais</h1>
          <p className="text-muted-foreground">Registre servicos eventuais para os clientes</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Servico
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <Select value={sector} onValueChange={setSector}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Setor" />
            </SelectTrigger>
            <SelectContent>
              {sectorOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">De:</span>
            <Input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-[150px]"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Ate:</span>
            <Input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-[150px]"
            />
          </div>
        </div>
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <ServiceList
            services={data?.data || []}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </Card>

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Anterior
          </Button>
          <span className="text-sm text-muted-foreground">
            Pagina {page} de {data.totalPages}
          </span>
          <Button
            variant="outline"
            disabled={page === data.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Proxima
          </Button>
        </div>
      )}

      <ServiceForm
        service={selectedService}
        clients={clientsData?.data || []}
        open={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        isLoading={createService.isPending || updateService.isPending}
      />

      <Dialog open={!!serviceToDelete} onOpenChange={() => setServiceToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusao</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir este servico?
              Esta acao nao pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setServiceToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleteService.isPending}>
              {deleteService.isPending ? "Excluindo..." : "Excluir"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
