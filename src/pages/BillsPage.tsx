import { useState } from "react"
import { useBills, useSendBill, useMarkBillAsPaid } from "@/features/bills/hooks/useBills"
import { BillList } from "@/features/bills/components/BillList"
import { GenerateBillsModal } from "@/features/bills/components/GenerateBillsModal"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Plus, Search } from "lucide-react"
import { MonthlyBill } from "@/types/api.types"
import { formatMoney, formatCompetence } from "@/lib/utils"

const statusOptions = [
  { value: "all", label: "Todos os Status" },
  { value: "PENDING", label: "Pendente" },
  { value: "SENT", label: "Enviada" },
  { value: "PAID", label: "Paga" },
  { value: "OVERDUE", label: "Atrasada" },
  { value: "CANCELLED", label: "Cancelada" },
]

export function BillsPage() {
  const [page, setPage] = useState(1)
  const [competence, setCompetence] = useState("")
  const [status, setStatus] = useState("all")
  const [isGenerateOpen, setIsGenerateOpen] = useState(false)
  const [billToView, setBillToView] = useState<MonthlyBill | null>(null)
  const [billToPay, setBillToPay] = useState<MonthlyBill | null>(null)
  const [paidDate, setPaidDate] = useState(new Date().toISOString().split("T")[0])

  const { data, isLoading } = useBills({
    page,
    limit: 20,
    competence: competence || undefined,
    status: status !== "all" ? status : undefined,
  })

  const sendBill = useSendBill()
  const markAsPaid = useMarkBillAsPaid()

  const handleView = (bill: MonthlyBill) => {
    setBillToView(bill)
  }

  const handleSend = (bill: MonthlyBill) => {
    sendBill.mutate(bill.id)
  }

  const handleMarkPaid = (bill: MonthlyBill) => {
    setBillToPay(bill)
    setPaidDate(new Date().toISOString().split("T")[0])
  }

  const confirmMarkPaid = () => {
    if (billToPay) {
      markAsPaid.mutate(
        { id: billToPay.id, paidAt: paidDate },
        { onSuccess: () => setBillToPay(null) }
      )
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mensalidades</h1>
          <p className="text-muted-foreground">Gerencie as mensalidades dos clientes</p>
        </div>
        <Button onClick={() => setIsGenerateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Gerar Mensalidades
        </Button>
      </div>

      <Card className="p-4">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Competencia (YYYY-MM)"
              value={competence}
              onChange={(e) => setCompetence(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      <Card>
        {isLoading ? (
          <div className="flex h-64 items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <BillList
            bills={data?.data || []}
            onView={handleView}
            onSend={handleSend}
            onMarkPaid={handleMarkPaid}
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

      <GenerateBillsModal
        open={isGenerateOpen}
        onClose={() => setIsGenerateOpen(false)}
      />

      {/* View Bill Dialog */}
      <Dialog open={!!billToView} onOpenChange={() => setBillToView(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detalhes da Mensalidade</DialogTitle>
          </DialogHeader>
          {billToView && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Cliente</p>
                  <p className="font-medium">{billToView.clientName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Competencia</p>
                  <p className="font-medium">{formatCompetence(billToView.competence)}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base</span>
                  <span>{formatMoney(billToView.amounts.base)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Funcionarios</span>
                  <span>{formatMoney(billToView.amounts.employees)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ITR</span>
                  <span>{formatMoney(billToView.amounts.itr)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">DAS</span>
                  <span>{formatMoney(billToView.amounts.das)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recibo INSS</span>
                  <span>{formatMoney(billToView.amounts.inssReceipt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Recibo FGTS</span>
                  <span>{formatMoney(billToView.amounts.fgtsReceipt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Diversos</span>
                  <span>{formatMoney(billToView.amounts.misc)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Servicos Eventuais</span>
                  <span>{formatMoney(billToView.amounts.occasionalServices)}</span>
                </div>
                <div className="flex justify-between border-t pt-2 font-bold">
                  <span>Total</span>
                  <span>{formatMoney(billToView.amounts.total)}</span>
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setBillToView(null)}>
              Fechar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mark as Paid Dialog */}
      <Dialog open={!!billToPay} onOpenChange={() => setBillToPay(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Marcar como Paga</DialogTitle>
            <DialogDescription>
              Informe a data de pagamento para a mensalidade de {billToPay?.clientName}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="paidDate">Data de Pagamento</Label>
            <Input
              id="paidDate"
              type="date"
              value={paidDate}
              onChange={(e) => setPaidDate(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBillToPay(null)}>
              Cancelar
            </Button>
            <Button onClick={confirmMarkPaid} disabled={markAsPaid.isPending}>
              {markAsPaid.isPending ? "Salvando..." : "Confirmar"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
