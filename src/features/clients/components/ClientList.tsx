import { Client } from "@/types/api.types"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Trash2 } from "lucide-react"
import { formatMoney } from "@/lib/utils"

interface ClientListProps {
  clients: Client[]
  onEdit: (client: Client) => void
  onDelete: (client: Client) => void
}

const taxRegimeLabels: Record<string, string> = {
  SIMPLES: "Simples",
  LUCRO_PRESUMIDO: "L. Presumido",
  LUCRO_REAL: "L. Real",
  CEI: "CEI",
  MEI: "MEI",
  DOMESTICO: "Domestico",
}

export function ClientList({ clients, onEdit, onDelete }: ClientListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Codigo</TableHead>
          <TableHead>Nome</TableHead>
          <TableHead>Regime</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Telefone</TableHead>
          <TableHead className="text-right">Valor Base</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="w-[100px]">Acoes</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {clients.map((client) => (
          <TableRow key={client.id}>
            <TableCell className="font-medium">{client.code}</TableCell>
            <TableCell>
              <div>
                <p className="font-medium">{client.name}</p>
                {client.tradeName && (
                  <p className="text-sm text-muted-foreground">{client.tradeName}</p>
                )}
              </div>
            </TableCell>
            <TableCell>
              <Badge variant="secondary">{taxRegimeLabels[client.taxRegime]}</Badge>
            </TableCell>
            <TableCell>{client.contact.email || "-"}</TableCell>
            <TableCell>{client.contact.phone || "-"}</TableCell>
            <TableCell className="text-right">{formatMoney(client.billing.baseAmount)}</TableCell>
            <TableCell>
              <Badge variant={client.isActive ? "success" : "secondary"}>
                {client.isActive ? "Ativo" : "Inativo"}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => onEdit(client)}>
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onDelete(client)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
        {clients.length === 0 && (
          <TableRow>
            <TableCell colSpan={8} className="h-24 text-center">
              Nenhum cliente encontrado.
            </TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
