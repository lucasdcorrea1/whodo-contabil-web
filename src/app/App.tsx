import { QueryProvider } from "./providers/QueryProvider"
import { AuthProvider } from "@/features/auth/context/AuthContext"
import { Router } from "./Router"
import { Toaster } from "sonner"
import "@/styles/globals.css"

export default function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Router />
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryProvider>
  )
}
