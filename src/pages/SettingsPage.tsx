import { PageHeader } from "@/components/layout/PageHeader"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/features/auth/hooks/useAuth"

export function SettingsPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <PageHeader
        title="Configuracoes"
        description="Gerencie as configuracoes do sistema"
      />

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Informacoes do Usuario</CardTitle>
            <CardDescription>Seus dados de acesso ao sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Nome</label>
              <p className="text-lg">{user?.name || "Usuario"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Email</label>
              <p className="text-lg">{user?.email || "-"}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Perfil</label>
              <p className="text-lg capitalize">{user?.role || "admin"}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Sistema</CardTitle>
            <CardDescription>Informacoes sobre o sistema</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Versao</label>
              <p className="text-lg">1.0.0</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">API</label>
              <p className="text-lg font-mono text-sm">http://localhost:8091/api/v1</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
