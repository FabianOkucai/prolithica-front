"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'
import { Employee, Team, Project, employees as initialEmployees, teams as initialTeams, projects as initialProjects } from '@/lib/data'
export type { Employee, Team, Project }


// Define additional types not in data.ts
export interface Task {
    id: string
    title: string
    status: 'Pending' | 'In Progress' | 'Completed'
    dueDate: string
    priority: 'Low' | 'Medium' | 'High'
    assignedTo?: string // Employee ID
}

export interface Settings {
    theme: 'light' | 'dark' | 'system'
    emailNotifications: boolean
    desktopNotifications: boolean
    language: string
}

interface StorageContextType {
    // Data
    employees: Employee[]
    teams: Team[]
    projects: Project[]
    tasks: Task[]
    settings: Settings
    isLoading: boolean

    // Actions
    addEmployee: (employee: Omit<Employee, 'id'>) => void
    updateEmployee: (id: string, data: Partial<Employee>) => void
    addTeam: (team: Omit<Team, 'id'>) => void
    addProject: (project: Omit<Project, 'id'>) => void
    addTask: (task: Omit<Task, 'id'>) => void
    updateTask: (id: string, data: Partial<Task>) => void
    updateSettings: (settings: Partial<Settings>) => void
    resetData: () => void
}

const StorageContext = createContext<StorageContextType | undefined>(undefined)

const STORAGE_KEYS = {
    EMPLOYEES: 'parliament_employees',
    TEAMS: 'parliament_teams',
    PROJECTS: 'parliament_projects',
    TASKS: 'parliament_tasks',
    SETTINGS: 'parliament_settings'
}

const DEFAULT_SETTINGS: Settings = {
    theme: 'system',
    emailNotifications: true,
    desktopNotifications: false,
    language: 'en'
}

const DEFAULT_TASKS: Task[] = [
    { id: '1', title: 'Review Budget Proposal', status: 'Pending', priority: 'High', dueDate: '2024-03-15' },
    { id: '2', title: 'Update Team Roster', status: 'Completed', priority: 'Low', dueDate: '2024-03-10' },
    { id: '3', title: 'Prepare Q1 Report', status: 'In Progress', priority: 'Medium', dueDate: '2024-03-20' }
]

export function StorageProvider({ children }: { children: React.ReactNode }) {
    const [employees, setEmployees] = useState<Employee[]>([])
    const [teams, setTeams] = useState<Team[]>([])
    const [projects, setProjects] = useState<Project[]>([])
    const [tasks, setTasks] = useState<Task[]>([])
    const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
    const [isLoading, setIsLoading] = useState(true)

    // Load data from localStorage on mount
    useEffect(() => {
        const loadData = () => {
            try {
                const storedEmployees = localStorage.getItem(STORAGE_KEYS.EMPLOYEES)
                const storedTeams = localStorage.getItem(STORAGE_KEYS.TEAMS)
                const storedProjects = localStorage.getItem(STORAGE_KEYS.PROJECTS)
                const storedTasks = localStorage.getItem(STORAGE_KEYS.TASKS)
                const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS)

                setEmployees(storedEmployees ? JSON.parse(storedEmployees) : initialEmployees)
                setTeams(storedTeams ? JSON.parse(storedTeams) : initialTeams)
                setProjects(storedProjects ? JSON.parse(storedProjects) : initialProjects)
                setTasks(storedTasks ? JSON.parse(storedTasks) : DEFAULT_TASKS)
                setSettings(storedSettings ? JSON.parse(storedSettings) : DEFAULT_SETTINGS)
            } catch (error) {
                console.error('Failed to load data from localStorage:', error)
            } finally {
                setIsLoading(false)
            }
        }

        loadData()
    }, [])

    // Persistence helpers
    const save = (key: string, data: any) => {
        try {
            localStorage.setItem(key, JSON.stringify(data))
        } catch (error) {
            console.error(`Failed to save ${key} to localStorage:`, error)
        }
    }

    // Actions
    const addEmployee = (data: Omit<Employee, 'id'>) => {
        const newEmployee = { ...data, id: Math.random().toString(36).substr(2, 9) }
        const updated = [...employees, newEmployee]
        setEmployees(updated)
        save(STORAGE_KEYS.EMPLOYEES, updated)
    }

    const updateEmployee = (id: string, data: Partial<Employee>) => {
        const updated = employees.map(emp => emp.id === id ? { ...emp, ...data } : emp)
        setEmployees(updated)
        save(STORAGE_KEYS.EMPLOYEES, updated)
    }

    const addTeam = (data: Omit<Team, 'id'>) => {
        const newTeam = { ...data, id: Math.random().toString(36).substr(2, 9) }
        const updated = [...teams, newTeam]
        setTeams(updated)
        save(STORAGE_KEYS.TEAMS, updated)
    }

    const addProject = (data: Omit<Project, 'id'>) => {
        const newProject = { ...data, id: Math.random().toString(36).substr(2, 9) }
        const updated = [...projects, newProject]
        setProjects(updated)
        save(STORAGE_KEYS.PROJECTS, updated)
    }

    const addTask = (data: Omit<Task, 'id'>) => {
        const newTask = { ...data, id: Math.random().toString(36).substr(2, 9) }
        const updated = [newTask, ...tasks] // Add to top
        setTasks(updated)
        save(STORAGE_KEYS.TASKS, updated)
    }

    const updateTask = (id: string, data: Partial<Task>) => {
        const updated = tasks.map(t => t.id === id ? { ...t, ...data } : t)
        setTasks(updated)
        save(STORAGE_KEYS.TASKS, updated)
    }


    const updateSettings = (data: Partial<Settings>) => {
        const updated = { ...settings, ...data }
        setSettings(updated)
        save(STORAGE_KEYS.SETTINGS, updated)
    }

    const resetData = () => {
        localStorage.clear()
        window.location.reload()
    }

    return (
        <StorageContext.Provider value={{
            employees,
            teams,
            projects,
            tasks,
            settings,
            isLoading,
            addEmployee,
            updateEmployee,
            addTeam,
            addProject,
            addTask,
            updateTask,
            updateSettings,
            resetData
        }}>
            {children}
        </StorageContext.Provider>
    )
}

export function useStorage() {
    const context = useContext(StorageContext)
    if (context === undefined) {
        throw new Error('useStorage must be used within a StorageProvider')
    }
    return context
}

