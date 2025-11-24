import React from 'react'

export const Avatar = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <div className={className}>{children}</div>
)

export const AvatarFallback = ({ children, className }: { children?: React.ReactNode, className?: string }) => (
  <div className={className}>{children}</div>
)
