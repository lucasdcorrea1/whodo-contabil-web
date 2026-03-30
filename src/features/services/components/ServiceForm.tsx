import { useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { OccasionalService, Client } from "@/types/api.types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ScrollArea } from "@/components/ui/scroll-area"

const serviceSchema = z.object({
  clientId: z.string().min(1, "Cliente obrigatorio"),
  serviceDate: z.string().min(1, "Data obrigatoria"),
  sector: z.enum(["MASSON", "MS_GESTOR"]),
  services: z.object({
    dae: z.coerce.number().min(0),
    das: z.coerce.number().min(0),
    fgts: z.coerce.number().min(0),
    inss: z.coerce.number().min(0),
    nf: z.coerce.number().min(0),
    diffRate: z.coerce.number().min(0),
    darfIR: z.coerce.number().min(0),
    other: z.string().optional(),
  }),
  amount: z.coerce.number().min(0, "Valor obrigatorio"),
})

type ServiceFormData = z.infer<typeof serviceSchema>

interface ServiceFormProps {
  service?: OccasionalService | null
  clients: Client[]
  open: boolean
  onClose: () => void
  onSubmit: (data: ServiceFormData) => void
  isLoading?: boolean
}

const sectors = [
  { value: "MASSON", label: "Masson" },
  { value: "MS_GESTOR", label: "MS Gestor" },
]

const getDefaultValues = (service?: OccasionalService | null): ServiceFormData => ({
  clientId: service?.clientId || "",
  serviceDate: service?.serviceDate || new Date().toISOString().split("T")[0],
  sector: service?.sector || "MASSON",
  services: {
    dae: service?.services?.dae || 0,
    das: service?.services?.das || 0,
    fgts: service?.services?.fgts || 0,
    inss: service?.services?.inss || 0,
    nf: service?.services?.nf || 0,
    diffRate: service?.services?.diffRate || 0,
    darfIR: service?.services?.darfIR || 0,
    other: service?.services?.other || "",
  },
  amount: service?.amount || 0,
})

export function ServiceForm({ service, clients, open, onClose, onSubmit, isLoading }: ServiceFormProps) {
  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<ServiceFormData>({
    resolver: zodResolver(serviceSchema),
    defaultValues: getDefaultValues(service),
  })

  // Reset form when dialog opens/closes or service changes
  useEffect(() => {
    if (open) {
      reset(getDefaultValues(service))
    }
  }, [open, service, reset])

  const clientId = watch("clientId")
  const sector = watch("sector")

  const handleFormSubmit = (data: ServiceFormData) => {
    onSubmit(data)
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{service ? "Editar Servico" : "Novo Servico"}</DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-120px)] pr-4">
          <form id="service-form" onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            {/* Dados Basicos */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Dados do Servico</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="clientId">Cliente *</Label>
                  <Select value={clientId} onValueChange={(v) => setValue("clientId", v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um cliente" />
                    </SelectTrigger>
                    <SelectContent>
                      {clients.map((client) => (
                        <SelectItem key={client.id} value={client.id}>
                          {client.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.clientId && <p className="text-sm text-destructive">{errors.clientId.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="serviceDate">Data do Servico *</Label>
                  <Input id="serviceDate" type="date" {...register("serviceDate")} />
                  {errors.serviceDate && <p className="text-sm text-destructive">{errors.serviceDate.message}</p>}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="sector">Setor *</Label>
                  <Select value={sector} onValueChange={(v) => setValue("sector", v as ServiceFormData["sector"])}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {sectors.map((s) => (
                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="amount">Valor Total (R$) *</Label>
                  <Input id="amount" type="number" step="0.01" {...register("amount")} />
                  {errors.amount && <p className="text-sm text-destructive">{errors.amount.message}</p>}
                </div>
              </div>
            </div>

            {/* Quantidades de Servicos */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Quantidades de Servicos</h3>
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="services.dae">DAE</Label>
                  <Input id="services.dae" type="number" {...register("services.dae")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.das">DAS</Label>
                  <Input id="services.das" type="number" {...register("services.das")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.fgts">FGTS</Label>
                  <Input id="services.fgts" type="number" {...register("services.fgts")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.inss">INSS</Label>
                  <Input id="services.inss" type="number" {...register("services.inss")} />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="services.nf">NF</Label>
                  <Input id="services.nf" type="number" {...register("services.nf")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.diffRate">Dif. Aliquota</Label>
                  <Input id="services.diffRate" type="number" {...register("services.diffRate")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.darfIR">DARF IR</Label>
                  <Input id="services.darfIR" type="number" {...register("services.darfIR")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="services.other">Outros</Label>
                  <Input id="services.other" {...register("services.other")} placeholder="Descricao" />
                </div>
              </div>
            </div>
          </form>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="service-form" disabled={isLoading}>
            {isLoading ? "Salvando..." : "Salvar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
