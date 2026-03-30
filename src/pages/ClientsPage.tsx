import { useState } from "react"
import { useClients, useCreateClient, useUpdateClient, useDeleteClient } from "@/features/clients/hooks/useClients"
import { ClientList } from "@/features/clients/components/ClientList"
import { ClientFilters } from "@/features/clients/components/ClientFilters"
import { ClientForm } from "@/features/clients/components/ClientForm"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Plus } from "lucide-react"
import { Client } from "@/types/api.types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"

export function ClientsPage() {
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState("")
  const [taxRegime, setTaxRegime] = useState("all")
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedClient, setSelectedClient] = useState<Client | null>(null)
  const [clientToDelete, setClientToDelete] = useState<Client | null>(null)

  const { data, isLoading } = useClients({
    page,
    limit: 20,
    search: search || undefined,
    taxRegime: taxRegime !== "all" ? taxRegime : undefined,
  })

  const createClient = useCreateClient()
  const updateClient = useUpdateClient()
  const deleteClient = useDeleteClient()

  const handleEdit = (client: Client) => {
    setSelectedClient(client)
    setIsFormOpen(true)
  }

  const handleDelete = (client: Client) => {
    setClientToDelete(client)
  }

  const confirmDelete = () => {
    if (clientToDelete) {
      deleteClient.mutate(clientToDelete.id, {
        onSuccess: () => setClientToDelete(null),
      })
    }
  }

  const handleFormSubmit = (data: Partial<Client>) => {
    if (selectedClient) {
      updateClient.mutate(
        { id: selectedClient.id, data },
        { onSuccess: () => { setIsFormOpen(false); setSelectedClient(null) } }
      )
    } else {
      createClient.mutate(data, {
        onSuccess: () => { setIsFormOpen(false) },
      })
    }
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setSelectedClient(null)
  }

  const handleClearFilters = () => {
    setSearch("")
    setTaxRegime("all")
    setPage(1)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Clientes</h1>
          <p className="text-muted-foreground">Gerencie seus clientes</p>
        </div>
        <Button onClick={() => setIsFormOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Novo Cliente
        </Button>
      </div>

      <Card className="p-4">
        <ClientFilters
          search={search}
          taxRegime={taxRegime}
          onSearchChange={setSearch}
          onTaxRegimeChange={setTaxRegime}
          onClear={handleClearFilters}
        />
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <ClientList
            clients={data?.data || []}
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

      <ClientForm
        client={selectedClient}
        open={isFormOpen}
        onClose={handleFormClose}
        onSubmit={handleFormSubmit}
        isLoading={createClient.isPending || updateClient.isPending}
      />

      <Dialog open={!!clientToDelete} onOpenChange={() => setClientToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusao</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir o cliente {clientToDelete?.name}?
              Esta acao nao pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setClientToDelete(null)}>
              Cancelar
            </Button>
            <Button variant="destructive" onClick={confirmDelete} disabled={deleteClient.isPending}>
              {deleteClient.isPending ? "Excluindo..." : "Excluir"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
