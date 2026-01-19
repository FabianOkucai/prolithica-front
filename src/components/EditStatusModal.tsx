"use client"
import React, { useState, useEffect } from 'react'
import { XCircle } from 'lucide-react'
import { useStorage, Employee } from '@/contexts/StorageContext'

interface EditStatusModalProps {
    isOpen: boolean
    onClose: () => void
    employee: Employee | null
}

export default function EditStatusModal({ isOpen, onClose, employee }: EditStatusModalProps) {
    const { updateEmployee } = useStorage()
    const [status, setStatus] = useState<Employee['status']>('Available')
    const [reason, setReason] = useState('')

    useEffect(() => {
        if (employee) {
            setStatus(employee.status)
            setReason('') // Reset reason on new employee open
        }
    }, [employee])

    if (!isOpen || !employee) return null

    const handleUpdate = () => {
        if (employee) {
            updateEmployee(employee.id, { status })
            onClose()
        }
    }

    const getButtonClass = (btnStatus: Employee['status'], activeColor: string) => {
        const isActive = status === btnStatus
        // Extract the color name (e.g., 'green') from the activeColor string 'bg-green-600 ...'
        // This is a bit hacky but works given the consistent string pattern, or I can pass ring color explicitly.
        // Let's just use the activeColor string directly and assume it has the ring color content or ignore ring color extraction and just use a generic ring or rely on the class string.
        // Actually, the previous code extracted ring color: `ring-${activeColor.split(' ')[0].replace('bg-', '')}` -> ring-green-600

        const ringColor = activeColor.split(' ')[0].replace('bg-', '') // e.g. green-600

        return `px-3 py-3 rounded-2xl text-xs font-bold transition-all border ${isActive
                ? `${activeColor} ring-2 ring-offset-1 ring-${ringColor}`
                : `bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100`
            }`
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] animate-fade-in">
            {/* Centered popup */}
            <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-[380px] p-6 m-4 animate-scale-up relative border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">Change Status</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
                        <XCircle className="w-6 h-6" />
                    </button>
                </div>

                <div className="text-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg mx-auto mb-3 shadow-lg">
                        {employee.initials}
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">{employee.name}</h4>
                    <p className="text-sm text-gray-500">Currently <span className="font-medium">{employee.status}</span></p>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-6">
                    <button
                        onClick={() => setStatus('Available')}
                        className={getButtonClass('Available', 'bg-green-600 text-white border-green-600')}
                    >
                        Available
                    </button>
                    <button
                        onClick={() => setStatus('Unavailable')}
                        className={getButtonClass('Unavailable', 'bg-red-600 text-white border-red-600')}
                    >
                        Unavailable
                    </button>
                    <button
                        onClick={() => setStatus('Out-of-office')}
                        className={getButtonClass('Out-of-office', 'bg-gray-600 text-white border-gray-600')}
                    >
                        Out-of-office
                    </button>
                    <button
                        onClick={() => setStatus('Coming late')}
                        className={getButtonClass('Coming late', 'bg-yellow-500 text-white border-yellow-500')}
                    >
                        Coming late
                    </button>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Reason for change</label>
                    <textarea
                        value={reason}
                        onChange={(e) => setReason(e.target.value)}
                        placeholder="Please provide the reason for the status change"
                        className="w-full px-4 py-3 border border-gray-200 rounded-2xl text-sm h-20 resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all"
                    />
                </div>

                <div className="flex space-x-3">
                    <button onClick={onClose} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-2xl text-sm font-medium hover:bg-gray-300 transition-colors">
                        Cancel
                    </button>
                    <button onClick={handleUpdate} className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-2xl text-sm font-medium hover:shadow-lg transition-all">
                        Update Status
                    </button>
                </div>
            </div>
        </div>
    )
}
