import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

type BillStatus = "PENDING" | "SENT" | "PAID" | "OVERDUE" | "CANCELLED"
type ClientStatus = "ACTIVE" | "INACTIVE"
type ServiceStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"

type Status = BillStatus | ClientStatus | ServiceStatus | string

const statusConfig: Record<string, { label: string; className: string }> = {
  // Bill statuses
  PENDING: { label: "Pendente", className: "bg-warning text-warning-foreground" },
  SENT: { label: "Enviada", className: "bg-blue-500 text-white" },
  PAID: { label: "Paga", className: "bg-success text-success-foreground" },
  OVERDUE: { label: "Vencida", className: "bg-danger text-danger-foreground" },
  CANCELLED: { label: "Cancelada", className: "bg-gray-500 text-white" },
  
  // Client statuses
  ACTIVE: { label: "Ativo", className: "bg-success text-success-foreground" },
  INACTIVE: { label: "Inativo", className: "bg-gray-500 text-white" },
  
  // Service statuses
  IN_PROGRESS: { label: "Em Andamento", className: "bg-blue-500 text-white" },
  COMPLETED: { label: "Concluido", className: "bg-success text-success-foreground" },
}

interface StatusBadgeProps {
  status: Status
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status] || { 
    label: status, 
    className: "bg-gray-100 text-gray-800" 
  }
  
  return (
    <Badge className={cn(config.className, className)}>
      {config.label}
    </Badge>
  )
}
