import { Link, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Home, Users, FileText, Wrench, LogOut, Settings, Upload } from "lucide-react"
import { useAuth } from "@/features/auth/hooks/useAuth"

const menuItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: Users, label: "Clientes", path: "/clients" },
  { icon: FileText, label: "Mensalidades", path: "/bills" },
  { icon: Wrench, label: "Servicos", path: "/services" },
  { icon: Upload, label: "Importar", path: "/import" },
  { icon: Settings, label: "Configuracoes", path: "/settings" },
]

export function Sidebar() {
  const location = useLocation()
  const { logout } = useAuth()
  
  return (
    <aside className="w-64 bg-primary text-white min-h-screen flex flex-col">
      <div className="p-6">
        <h1 className="text-xl font-bold">WhoDo Contabil</h1>
        <p className="text-sm text-white/60 mt-1">Sistema de Gestao</p>
      </div>
      
      <nav className="flex-1 px-4 space-y-1">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
              location.pathname === item.path
                ? "bg-white/20 text-white"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            )}
          >
            <item.icon className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
      
      <div className="p-4 border-t border-white/10">
        <button 
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          Sair
        </button>
      </div>
    </aside>
  )
}
