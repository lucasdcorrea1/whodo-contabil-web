import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { toast } from "sonner"
import { Upload, Users, FileText, CheckCircle2, Loader2 } from "lucide-react"
import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileDropzone } from "@/features/import/components/FileDropzone"
import { ImportPreview } from "@/features/import/components/ImportPreview"
import { importService, type ImportPreviewResponse, type ImportResult } from "@/features/import/services/importService"

type ImportType = "clients" | "services" | null
type Step = "select" | "preview" | "importing" | "result"

export function ImportPage() {
  const [importType, setImportType] = useState<ImportType>(null)
  const [step, setStep] = useState<Step>("select")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<ImportPreviewResponse | null>(null)
  const [result, setResult] = useState<ImportResult | null>(null)

  // Preview mutation
  const previewMutation = useMutation({
    mutationFn: async (file: File) => {
      if (importType === "clients") {
        return importService.previewClients(file)
      } else {
        return importService.previewServices(file)
      }
    },
    onSuccess: (data) => {
      setPreview(data)
      setStep("preview")
    },
    onError: () => {
      toast.error("Erro ao processar arquivo. Verifique se o formato esta correto.")
    },
  })

  // Import mutation
  const importMutation = useMutation({
    mutationFn: async (file: File) => {
      if (importType === "clients") {
        return importService.importClients(file)
      } else {
        return importService.importServices(file)
      }
    },
    onSuccess: (data) => {
      setResult(data)
      setStep("result")
      toast.success(`Importacao concluida! ${data.imported} criados, ${data.updated} atualizados.`)
    },
    onError: () => {
      toast.error("Erro ao importar dados.")
    },
  })

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
    previewMutation.mutate(file)
  }

  const handleImport = () => {
    if (selectedFile) {
      setStep("importing")
      importMutation.mutate(selectedFile)
    }
  }

  const handleReset = () => {
    setImportType(null)
    setStep("select")
    setSelectedFile(null)
    setPreview(null)
    setResult(null)
  }

  const handleBack = () => {
    if (step === "preview") {
      setSelectedFile(null)
      setPreview(null)
    } else if (step === "result") {
      handleReset()
    }
  }

  return (
    <div className="space-y-6">
        <PageHeader
          title="Importar Dados"
          description="Importe clientes e servicos das planilhas Excel"
        />

        {/* Step: Select Type */}
        {step === "select" && !importType && (
          <div className="grid md:grid-cols-2 gap-6">
            <Card
              className="cursor-pointer hover:border-primary transition-colors"
              onClick={() => setImportType("clients")}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-blue-100">
                    <Users className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle>Importar Clientes</CardTitle>
                    <CardDescription>Planilha de Mensalidades</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Importe a planilha de mensalidades para cadastrar ou atualizar clientes.
                  Os dados serao criados ou atualizados com base no codigo do cliente.
                </p>
              </CardContent>
            </Card>

            <Card
              className="cursor-pointer hover:border-primary transition-colors"
              onClick={() => setImportType("services")}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-lg bg-green-100">
                    <FileText className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <CardTitle>Importar Servicos Eventuais</CardTitle>
                    <CardDescription>Planilha de Servicos</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Importe a planilha de servicos eventuais para registrar DAE, DAS, FGTS,
                  INSS, NF e outros servicos prestados.
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step: Upload File */}
        {step === "select" && importType && !selectedFile && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {importType === "clients" ? (
                    <Users className="h-6 w-6 text-blue-600" />
                  ) : (
                    <FileText className="h-6 w-6 text-green-600" />
                  )}
                  <div>
                    <CardTitle>
                      {importType === "clients" ? "Importar Clientes" : "Importar Servicos"}
                    </CardTitle>
                    <CardDescription>Selecione o arquivo Excel para importar</CardDescription>
                  </div>
                </div>
                <Button variant="outline" onClick={handleReset}>
                  Voltar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <FileDropzone
                onFileSelect={handleFileSelect}
                selectedFile={selectedFile}
                onClear={() => setSelectedFile(null)}
                disabled={previewMutation.isPending}
              />

              {previewMutation.isPending && (
                <div className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Processando arquivo...
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Step: Preview */}
        {step === "preview" && preview && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Preview da Importacao</h2>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleBack}>
                  Cancelar
                </Button>
                <Button
                  onClick={handleImport}
                  disabled={preview.validRows === 0}
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Importar {preview.validRows} registros
                </Button>
              </div>
            </div>

            <ImportPreview preview={preview} type={importType!} />
          </div>
        )}

        {/* Step: Importing */}
        {step === "importing" && (
          <Card>
            <CardContent className="py-12">
              <div className="flex flex-col items-center justify-center gap-4">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <div className="text-center">
                  <p className="font-medium text-lg">Importando dados...</p>
                  <p className="text-muted-foreground">Isso pode levar alguns segundos</p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step: Result */}
        {step === "result" && result && (
          <Card>
            <CardContent className="py-8">
              <div className="flex flex-col items-center justify-center gap-6">
                <div className="p-4 rounded-full bg-green-100">
                  <CheckCircle2 className="h-12 w-12 text-green-600" />
                </div>
                <div className="text-center">
                  <p className="font-medium text-xl">Importacao Concluida!</p>
                  <p className="text-muted-foreground mt-1">
                    Os dados foram processados com sucesso
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-8 mt-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold">{result.totalRows}</p>
                    <p className="text-sm text-muted-foreground">Total</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-green-600">{result.imported}</p>
                    <p className="text-sm text-muted-foreground">Criados</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-blue-600">{result.updated}</p>
                    <p className="text-sm text-muted-foreground">Atualizados</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-bold text-red-600">{result.errors}</p>
                    <p className="text-sm text-muted-foreground">Erros</p>
                  </div>
                </div>

                {result.errorList && result.errorList.length > 0 && (
                  <div className="w-full mt-4 p-4 bg-red-50 rounded-lg">
                    <p className="font-medium text-red-700 mb-2">Erros encontrados:</p>
                    <ul className="text-sm text-red-600 space-y-1">
                      {result.errorList.slice(0, 5).map((error, index) => (
                        <li key={index}>Linha {error.row}: {error.message}</li>
                      ))}
                      {result.errorList.length > 5 && (
                        <li>... e mais {result.errorList.length - 5} erros</li>
                      )}
                    </ul>
                  </div>
                )}

                <Button onClick={handleReset} className="mt-4">
                  Nova Importacao
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
    </div>
  )
}
