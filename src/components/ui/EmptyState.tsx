"use client"
import React from 'react'
import { Button } from './Button'
import { Card, CardContent } from './Card'
import { Plus, Search, FileText, Users, Calendar, Settings } from 'lucide-react'

interface EmptyStateProps {
  variant?: 'default' | 'search' | 'documents' | 'users' | 'calendar' | 'settings'
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
  actionHref?: string
  className?: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  variant = 'default',
  title,
  description,
  actionLabel,
  onAction,
  actionHref,
  className = ''
}) => {
  const getIllustration = () => {
    const iconClasses = "w-16 h-16 text-gray-300 mb-6"
    
    switch (variant) {
      case 'search':
        return <Search className={iconClasses} />
      case 'documents':
        return <FileText className={iconClasses} />
      case 'users':
        return <Users className={iconClasses} />
      case 'calendar':
        return <Calendar className={iconClasses} />
      case 'settings':
        return <Settings className={iconClasses} />
      default:
        return (
          <div className="w-16 h-16 bg-gray-100 rounded-apple-lg flex items-center justify-center mb-6">
            <div className="w-8 h-8 bg-gray-200 rounded-apple"></div>
          </div>
        )
    }
  }

  const content = (
    <div className={`flex flex-col items-center justify-center text-center p-12 ${className}`}>
      <div className="animate-bounce-subtle">
        {getIllustration()}
      </div>
      
      <h3 className="text-xl font-semibold text-gray-900 mb-2 tracking-tight">
        {title}
      </h3>
      
      <p className="text-gray-600 mb-8 max-w-md leading-relaxed">
        {description}
      </p>
      
      {(actionLabel && (onAction || actionHref)) && (
        <div className="animate-fade-in">
          {actionHref ? (
            <Button 
              as="a" 
              href={actionHref}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              {actionLabel}
            </Button>
          ) : (
            <Button 
              onClick={onAction}
              className="gap-2"
            >
              <Plus className="w-4 h-4" />
              {actionLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  )

  return (
    <Card className="border-dashed border-2 border-gray-200 bg-gray-50/50 hover:bg-gray-50 transition-colors duration-300">
      <CardContent className="p-0">
        {content}
      </CardContent>
    </Card>
  )
}

// Specialized empty states for common use cases
export const EmptyDocuments = () => (
  <EmptyState
    variant="documents"
    title="No documents found"
    description="Get started by uploading your first document or creating a new one."
    actionLabel="Upload Document"
  />
)

export const EmptyUsers = () => (
  <EmptyState
    variant="users"
    title="No users found"
    description="Start building your team by inviting users to join your parliament workspace."
    actionLabel="Invite User"
  />
)

export const EmptyCalendar = () => (
  <EmptyState
    variant="calendar"
    title="No events scheduled"
    description="Your calendar is clear. Schedule your first parliamentary session or meeting."
    actionLabel="Schedule Event"
  />
)

export const EmptySearch = ({ query }: { query: string }) => (
  <EmptyState
    variant="search"
    title={`No results for "${query}"`}
    description="Try adjusting your search terms or browse through categories to find what you're looking for."
  />
)
