import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { AlertCircle, CheckCircle2, FileSpreadsheet } from "lucide-react"
import type { ImportPreviewResponse } from "../services/importService"

interface ImportPreviewProps {
  preview: ImportPreviewResponse
  type: "clients" | "services"
}

export function ImportPreview({ preview, type }: ImportPreviewProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(value)
  }

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-2xl font-bold">{preview.totalRows}</p>
                <p className="text-sm text-muted-foreground">Total de linhas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <div>
                <p className="text-2xl font-bold text-green-600">{preview.validRows}</p>
                <p className="text-sm text-muted-foreground">Validas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="text-2xl font-bold text-red-600">{preview.invalidRows}</p>
                <p className="text-sm text-muted-foreground">Com erros</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-sm text-muted-foreground truncate">
              <p className="font-medium text-foreground">Arquivo</p>
              <p className="truncate">{preview.fileName}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Errors */}
      {preview.errors && preview.errors.length > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-700 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Erros encontrados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm text-red-600">
              {preview.errors.slice(0, 10).map((error, index) => (
                <li key={index}>
                  Linha {error.row}: {error.message}
                </li>
              ))}
              {preview.errors.length > 10 && (
                <li className="font-medium">
                  ... e mais {preview.errors.length - 10} erros
                </li>
              )}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Data Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Preview dos dados ({Math.min(preview.validRows, 50)} primeiros)</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            {type === "clients" && preview.clients && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Codigo</TableHead>
                    <TableHead>Nome</TableHead>
                    <TableHead>Regime</TableHead>
                    <TableHead>Atividade</TableHead>
                    <TableHead className="text-right">Mensalidade</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Canal</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {preview.clients.slice(0, 50).map((client) => (
                    <TableRow key={client.rowNumber}>
                      <TableCell className="text-muted-foreground">{client.rowNumber}</TableCell>
                      <TableCell className="font-mono">{client.code || "-"}</TableCell>
                      <TableCell className="font-medium max-w-[200px] truncate">
                        {client.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{client.taxRegime}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[150px] truncate">{client.activity}</TableCell>
                      <TableCell className="text-right">{formatCurrency(client.baseAmount)}</TableCell>
                      <TableCell className="text-right font-medium">
                        {formatCurrency(client.total)}
                      </TableCell>
                      <TableCell>{client.channel || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}

            {type === "services" && preview.services && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">#</TableHead>
                    <TableHead>Data</TableHead>
                    <TableHead>Codigo</TableHead>
                    <TableHead>Empresa</TableHead>
                    <TableHead>Setor</TableHead>
                    <TableHead className="text-center">DAE</TableHead>
                    <TableHead className="text-center">DAS</TableHead>
                    <TableHead className="text-center">FGTS</TableHead>
                    <TableHead className="text-center">INSS</TableHead>
                    <TableHead className="text-center">NF</TableHead>
                    <TableHead>Outros</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {preview.services.slice(0, 50).map((service) => (
                    <TableRow key={service.rowNumber}>
                      <TableCell className="text-muted-foreground">{service.rowNumber}</TableCell>
                      <TableCell>{service.date}</TableCell>
                      <TableCell className="font-mono">{service.code || "-"}</TableCell>
                      <TableCell className="font-medium max-w-[200px] truncate">
                        {service.companyName}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{service.sector}</Badge>
                      </TableCell>
                      <TableCell className="text-center">{service.dae || "-"}</TableCell>
                      <TableCell className="text-center">{service.das || "-"}</TableCell>
                      <TableCell className="text-center">{service.fgts || "-"}</TableCell>
                      <TableCell className="text-center">{service.inss || "-"}</TableCell>
                      <TableCell className="text-center">{service.nf || "-"}</TableCell>
                      <TableCell className="max-w-[150px] truncate">{service.other || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
