"use client"
import { useEffect } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import LoadingState from '@/components/LoadingState'

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated, isLoading } = useAuth()
    const router = useRouter()
    const pathname = usePathname()

    useEffect(() => {
        if (!isLoading && !isAuthenticated && !pathname.startsWith('/auth')) {
            router.push('/auth/signin')
        }
    }, [isLoading, isAuthenticated, router, pathname])

    if (isLoading) {
        return <LoadingState />
    }

    if (!isAuthenticated && !pathname.startsWith('/auth')) {
        return null
    }

    return <>{children}</>
}
