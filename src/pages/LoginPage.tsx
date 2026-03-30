import { Navigate } from "react-router-dom"
import { LoginForm } from "@/features/auth/components/LoginForm"
import { useAuth } from "@/features/auth/hooks/useAuth"

export function LoginPage() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30">
      <LoginForm />
    </div>
  )
}
