"use client"
import React, { createContext, useContext, useState, ReactNode } from 'react'
import { Employee, Team, Project, employees as initialEmployees, teams as initialTeams, projects as initialProjects } from '@/lib/data'

interface DataContextType {
  employees: Employee[]
  teams: Team[]
  projects: Project[]
  updateEmployeeStatus: (employeeId: string, status: Employee['status']) => void
  addEmployee: (employee: Employee) => void
  updateEmployee: (employeeId: string, updates: Partial<Employee>) => void
  deleteEmployee: (employeeId: string) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees)
  const [teams, setTeams] = useState<Team[]>(initialTeams)
  const [projects, setProjects] = useState<Project[]>(initialProjects)

  const updateEmployeeStatus = (employeeId: string, status: Employee['status']) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === employeeId ? { ...emp, status } : emp
      )
    )
  }

  const addEmployee = (employee: Employee) => {
    setEmployees(prev => [...prev, employee])
  }

  const updateEmployee = (employeeId: string, updates: Partial<Employee>) => {
    setEmployees(prev => 
      prev.map(emp => 
        emp.id === employeeId ? { ...emp, ...updates } : emp
      )
    )
  }

  const deleteEmployee = (employeeId: string) => {
    setEmployees(prev => prev.filter(emp => emp.id !== employeeId))
    // Also remove from teams
    setTeams(prev => 
      prev.map(team => ({
        ...team,
        members: team.members.filter(memberId => memberId !== employeeId)
      }))
    )
  }

  return (
    <DataContext.Provider value={{
      employees,
      teams,
      projects,
      updateEmployeeStatus,
      addEmployee,
      updateEmployee,
      deleteEmployee
    }}>
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
