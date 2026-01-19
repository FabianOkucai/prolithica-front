"use client"
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { Employee, employees } from '@/lib/data'

// Extend Employee type to include role for RBAC if not already present
// In a real app, this would be more robust. For now, we infer role from the 'role' field or department.
export type UserRole = 'admin' | 'staff'

export interface User extends Employee {
    userRole: UserRole
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (email: string) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        // Check local storage on mount
        const storedUser = localStorage.getItem('parliament_user')
        if (storedUser) {
            try {
                setUser(JSON.parse(storedUser))
            } catch (e) {
                console.error("Failed to parse stored user", e)
                localStorage.removeItem('parliament_user')
            }
        }
        setIsLoading(false)
    }, [])

    const login = async (email: string) => {
        setIsLoading(true)
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 800))

        const foundEmployee = employees.find(e => e.email.toLowerCase() === email.toLowerCase())

        if (foundEmployee) {
            // Determine role based on department or specific logic
            // For demo: Admin department or specific emails get 'admin' role
            const role: UserRole = (foundEmployee.department === 'Admin' || foundEmployee.email.includes('admin')) ? 'admin' : 'staff'

            const userWithRole: User = { ...foundEmployee, userRole: role }

            setUser(userWithRole)
            localStorage.setItem('parliament_user', JSON.stringify(userWithRole))
            return
        }

        setIsLoading(false)
        throw new Error('Invalid credentials')
    }

    const logout = () => {
        setUser(null)
        localStorage.removeItem('parliament_user')
        router.push('/auth/signin')
    }

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}
