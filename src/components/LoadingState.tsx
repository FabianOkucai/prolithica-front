"use client"
import React from 'react'
import { Skeleton, SkeletonCard } from './ui/Skeleton'

interface LoadingStateProps {
  variant?: 'dashboard' | 'list' | 'card' | 'table' | 'form'
  count?: number
}

export const LoadingState: React.FC<LoadingStateProps> = ({ 
  variant = 'dashboard', 
  count = 3 
}) => {
  const renderDashboardSkeleton = () => (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto animate-fade-in">
      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
          <div className="space-y-3">
            <Skeleton variant="text" width="300px" height="32px" />
            <Skeleton variant="text" width="400px" height="20px" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton variant="rectangular" width="120px" height="40px" />
            <Skeleton variant="rectangular" width="100px" height="40px" />
          </div>
        </div>
      </div>

      {/* Stats Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="bg-white p-6 rounded-apple-lg shadow-card border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <Skeleton variant="circular" width={48} height={48} />
              <Skeleton variant="rectangular" width="60px" height="24px" />
            </div>
            <div className="space-y-2">
              <Skeleton variant="text" width="80px" height="32px" />
              <Skeleton variant="text" width="120px" height="16px" />
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions Skeleton */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <Skeleton variant="text" width="200px" height="28px" />
          <Skeleton variant="rectangular" width="80px" height="32px" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-white p-6 rounded-apple-lg shadow-card border border-gray-100">
              <Skeleton variant="rectangular" width="48px" height="48px" className="mb-4" />
              <Skeleton variant="text" width="140px" height="20px" className="mb-2" />
              <Skeleton variant="text" width="100%" height="16px" />
            </div>
          ))}
        </div>
      </div>

      {/* Content Cards Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </div>
  )

  const renderListSkeleton = () => (
    <div className="space-y-4 animate-fade-in">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-white p-4 rounded-apple-lg shadow-card border border-gray-100">
          <div className="flex items-center space-x-4">
            <Skeleton variant="circular" width={40} height={40} />
            <div className="flex-1 space-y-2">
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </div>
            <Skeleton variant="rectangular" width={80} height={32} />
          </div>
        </div>
      ))}
    </div>
  )

  const renderCardSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  )

  const renderTableSkeleton = () => (
    <div className="bg-white rounded-apple-lg shadow-card border border-gray-100 overflow-hidden animate-fade-in">
      {/* Table Header */}
      <div className="px-6 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <Skeleton variant="text" width="200px" height="24px" />
          <Skeleton variant="rectangular" width="120px" height="36px" />
        </div>
      </div>
      
      {/* Table Rows */}
      <div className="divide-y divide-gray-100">
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="px-6 py-4">
            <div className="flex items-center space-x-4">
              <Skeleton variant="circular" width={32} height={32} />
              <div className="flex-1 grid grid-cols-4 gap-4">
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="text" />
                <Skeleton variant="rectangular" width={80} height={24} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderFormSkeleton = () => (
    <div className="bg-white p-6 rounded-apple-lg shadow-card border border-gray-100 animate-fade-in">
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton variant="text" width="200px" height="28px" />
          <Skeleton variant="text" width="300px" height="16px" />
        </div>
        
        {Array.from({ length: count }).map((_, index) => (
          <div key={index} className="space-y-2">
            <Skeleton variant="text" width="120px" height="16px" />
            <Skeleton variant="rectangular" width="100%" height="44px" />
          </div>
        ))}
        
        <div className="flex items-center gap-3 pt-4">
          <Skeleton variant="rectangular" width="120px" height="44px" />
          <Skeleton variant="rectangular" width="80px" height="44px" />
        </div>
      </div>
    </div>
  )

  switch (variant) {
    case 'dashboard':
      return renderDashboardSkeleton()
    case 'list':
      return renderListSkeleton()
    case 'card':
      return renderCardSkeleton()
    case 'table':
      return renderTableSkeleton()
    case 'form':
      return renderFormSkeleton()
    default:
      return renderDashboardSkeleton()
  }
}

export default LoadingState

// Spinner component for inline loading states
export const Spinner: React.FC<{ size?: 'sm' | 'md' | 'lg', className?: string }> = ({ 
  size = 'md', 
  className = '' 
}) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8'
  }

  return (
    <div className={`animate-spin ${sizeClasses[size]} ${className}`}>
      <svg className="w-full h-full" fill="none" viewBox="0 0 24 24">
        <circle 
          className="opacity-25" 
          cx="12" 
          cy="12" 
          r="10" 
          stroke="currentColor" 
          strokeWidth="4"
        />
        <path 
          className="opacity-75" 
          fill="currentColor" 
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
    </div>
  )
}

// Pulse loading indicator
export const PulseLoader: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex space-x-2 ${className}`}>
    {Array.from({ length: 3 }).map((_, index) => (
      <div
        key={index}
        className="w-2 h-2 bg-green-600 rounded-full animate-pulse-subtle"
        style={{ animationDelay: `${index * 200}ms` }}
      />
    ))}
  </div>
)
