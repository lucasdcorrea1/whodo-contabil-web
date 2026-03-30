import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Client } from "@/types/api.types"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"

const clientSchema = z.object({
  code: z.string().min(1, "Codigo obrigatorio"),
  name: z.string().min(1, "Nome obrigatorio"),
  tradeName: z.string().optional(),
  taxRegime: z.enum(["SIMPLES", "LUCRO_PRESUMIDO", "LUCRO_REAL", "CEI", "MEI", "DOMESTICO"]),
  activity: z.string().optional(),
  isActive: z.boolean(),
  contact: z.object({
    email: z.string().email("Email invalido").optional().or(z.literal("")),
    phone: z.string().optional(),
    whatsapp: z.string().optional(),
  }),
  billing: z.object({
    dueDay: z.coerce.number().min(1).max(31),
    channel: z.enum(["EMAIL", "WHATSAPP", "PLATFORM"]),
    baseAmount: z.coerce.number().min(0),
    employeeRate: z.coerce.number().min(0),
    employeeCount: z.coerce.number().min(0),
    itrAmount: z.coerce.number().min(0),
    dasAmount: z.coerce.number().min(0),
    inssReceiptAmount: z.coerce.number().min(0),
    fgtsReceiptAmount: z.coerce.number().min(0),
    miscAmount: z.coerce.number().min(0),
    adjustmentIndex: z.coerce.number().min(0),
  }),
  notes: z.string().optional(),
})

type ClientFormData = z.infer<typeof clientSchema>

interface ClientFormProps {
  client?: Client | null
  open: boolean
  onClose: () => void
  onSubmit: (data: ClientFormData) => void
  isLoading?: boolean
}

const taxRegimes = [
  { value: "SIMPLES", label: "Simples Nacional" },
  { value: "LUCRO_PRESUMIDO", label: "Lucro Presumido" },
  { value: "LUCRO_REAL", label: "Lucro Real" },
  { value: "CEI", label: "CEI" },
  { value: "MEI", label: "MEI" },
  { value: "DOMESTICO", label: "Domestico" },
]

const billingChannels = [
  { value: "EMAIL", label: "Email" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "PLATFORM", label: "Plataforma" },
]

export function ClientForm({ client, open, onClose, onSubmit, isLoading }: ClientFormProps) {
  const { register, handleSubmit, formState: { errors }, setValue, watch, reset } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: client || {
      code: "",
      name: "",
      tradeName: "",
      taxRegime: "SIMPLES",
      activity: "",
      isActive: true,
      contact: { email: "", phone: "", whatsapp: "" },
      billing: {
        dueDay: 10,
        channel: "EMAIL",
        baseAmount: 0,
        employeeRate: 0,
        employeeCount: 0,
        itrAmount: 0,
        dasAmount: 0,
        inssReceiptAmount: 0,
        fgtsReceiptAmount: 0,
        miscAmount: 0,
        adjustmentIndex: 0,
      },
      notes: "",
    },
  })

  const isActive = watch("isActive")
  const taxRegime = watch("taxRegime")
  const channel = watch("billing.channel")

  const handleFormSubmit = (data: ClientFormData) => {
    onSubmit(data)
    reset()
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{client ? "Editar Cliente" : "Novo Cliente"}</DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[calc(90vh-120px)] pr-4">
          <form id="client-form" onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
            {/* Dados Basicos */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Dados Basicos</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Codigo *</Label>
                  <Input id="code" {...register("code")} />
                  {errors.code && <p className="text-sm text-destructive">{errors.code.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="taxRegime">Regime Tributario *</Label>
                  <Select value={taxRegime} onValueChange={(v) => setValue("taxRegime", v as ClientFormData["taxRegime"])}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {taxRegimes.map((r) => (
                        <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">Razao Social *</Label>
                <Input id="name" {...register("name")} />
                {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="tradeName">Nome Fantasia</Label>
                <Input id="tradeName" {...register("tradeName")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="activity">Atividade</Label>
                <Input id="activity" {...register("activity")} />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="isActive"
                  checked={isActive}
                  onCheckedChange={(checked) => setValue("isActive", !!checked)}
                />
                <Label htmlFor="isActive">Cliente Ativo</Label>
              </div>
            </div>

            {/* Contato */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Contato</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="contact.email">Email</Label>
                  <Input id="contact.email" type="email" {...register("contact.email")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact.phone">Telefone</Label>
                  <Input id="contact.phone" {...register("contact.phone")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact.whatsapp">WhatsApp</Label>
                  <Input id="contact.whatsapp" {...register("contact.whatsapp")} />
                </div>
              </div>
            </div>

            {/* Cobranca */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium">Cobranca</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="billing.dueDay">Dia de Vencimento</Label>
                  <Input id="billing.dueDay" type="number" min="1" max="31" {...register("billing.dueDay")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.channel">Canal de Cobranca</Label>
                  <Select value={channel} onValueChange={(v) => setValue("billing.channel", v as ClientFormData["billing"]["channel"])}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {billingChannels.map((c) => (
                        <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.baseAmount">Valor Base (R$)</Label>
                  <Input id="billing.baseAmount" type="number" step="0.01" {...register("billing.baseAmount")} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="billing.employeeCount">Qtd. Funcionarios</Label>
                  <Input id="billing.employeeCount" type="number" {...register("billing.employeeCount")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.employeeRate">Valor/Funcionario (R$)</Label>
                  <Input id="billing.employeeRate" type="number" step="0.01" {...register("billing.employeeRate")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.adjustmentIndex">Indice de Reajuste (%)</Label>
                  <Input id="billing.adjustmentIndex" type="number" step="0.01" {...register("billing.adjustmentIndex")} />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="billing.itrAmount">ITR (R$)</Label>
                  <Input id="billing.itrAmount" type="number" step="0.01" {...register("billing.itrAmount")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.dasAmount">DAS (R$)</Label>
                  <Input id="billing.dasAmount" type="number" step="0.01" {...register("billing.dasAmount")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.miscAmount">Diversos (R$)</Label>
                  <Input id="billing.miscAmount" type="number" step="0.01" {...register("billing.miscAmount")} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="billing.inssReceiptAmount">Recibo INSS (R$)</Label>
                  <Input id="billing.inssReceiptAmount" type="number" step="0.01" {...register("billing.inssReceiptAmount")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="billing.fgtsReceiptAmount">Recibo FGTS (R$)</Label>
                  <Input id="billing.fgtsReceiptAmount" type="number" step="0.01" {...register("billing.fgtsReceiptAmount")} />
                </div>
              </div>
            </div>

            {/* Observacoes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Observacoes</Label>
              <Textarea id="notes" {...register("notes")} />
            </div>
          </form>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="client-form" disabled={isLoading}>
            {isLoading ? "Salvando..." : "Salvar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
