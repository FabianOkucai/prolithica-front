"use client"
import { useState } from 'react'
import { X, CheckCircle, Users } from 'lucide-react'
import { useStorage, Team } from '@/contexts/StorageContext'

interface CreateTeamModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function CreateTeamModal({ isOpen, onClose }: CreateTeamModalProps) {
    const { addTeam, employees } = useStorage()
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [department, setDepartment] = useState('Budget')
    const [leaderId, setLeaderId] = useState('')

    if (!isOpen) return null

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!name || !leaderId) return

        const leader = employees.find(e => e.id === leaderId)

        addTeam({
            name,
            description,
            department,
            leader: leader ? leader.name : 'Unknown',
            leaderId,
            members: [leaderId], // Start with leader as member
            projects: 0,
            status: 'Active'
        })

        // Reset and close
        setName('')
        setDescription('')
        setDepartment('Budget')
        setLeaderId('')
        onClose()
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] animate-fade-in">
            <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 m-4 animate-scale-up">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">Create New Team</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X className="w-6 h-6 text-gray-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Team Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Innovation Squad"
                            className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500"
                            autoFocus
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="What is this team responsible for?"
                            className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 min-h-[100px]"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                            <select
                                value={department}
                                onChange={(e) => setDepartment(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                            >
                                <option value="Budget">Budget</option>
                                <option value="Finance">Finance</option>
                                <option value="Legal">Legal</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Team Leader</label>
                            <select
                                value={leaderId}
                                onChange={(e) => setLeaderId(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                                required
                            >
                                <option value="">Select Leader</option>
                                {employees.map(emp => (
                                    <option key={emp.id} value={emp.id}>{emp.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-medium rounded-2xl hover:bg-gray-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-2xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                            <CheckCircle className="w-5 h-5" />
                            Create Team
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
