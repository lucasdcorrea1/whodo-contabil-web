import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X } from "lucide-react"

interface ClientFiltersProps {
  search: string
  taxRegime: string
  onSearchChange: (value: string) => void
  onTaxRegimeChange: (value: string) => void
  onClear: () => void
}

const taxRegimes = [
  { value: "all", label: "Todos os Regimes" },
  { value: "SIMPLES", label: "Simples Nacional" },
  { value: "LUCRO_PRESUMIDO", label: "Lucro Presumido" },
  { value: "LUCRO_REAL", label: "Lucro Real" },
  { value: "CEI", label: "CEI" },
  { value: "MEI", label: "MEI" },
  { value: "DOMESTICO", label: "Domestico" },
]

export function ClientFilters({
  search,
  taxRegime,
  onSearchChange,
  onTaxRegimeChange,
  onClear,
}: ClientFiltersProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="relative flex-1 max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Buscar clientes..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
      
      <Select value={taxRegime} onValueChange={onTaxRegimeChange}>
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder="Regime Tributario" />
        </SelectTrigger>
        <SelectContent>
          {taxRegimes.map((regime) => (
            <SelectItem key={regime.value} value={regime.value}>
              {regime.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {(search || taxRegime !== "all") && (
        <Button variant="ghost" size="icon" onClick={onClear}>
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  )
}
