import { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useUserStore } from '../../store/AuthStore'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'admin' | 'resident'
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  requiredRole = 'admin' 
}) => {
  const navigate = useNavigate()
  const { token, user } = useUserStore()

  useEffect(() => {
    // Check if user is authenticated
    if (!token) {
      navigate('/auth/login')
      return
    }

    // Check if user has required role
    if (requiredRole && user.role !== requiredRole) {
      navigate('/auth/login')
      return
    }
  }, [token, user, navigate, requiredRole])

  // If not authenticated or wrong role, don't render children
  if (!token || (requiredRole && user.role !== requiredRole)) {
    return null
  }

  return <>{children}</>
}

export default ProtectedRoute
