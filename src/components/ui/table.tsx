import React from 'react'

export const Table = ({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) => <table className={className}>{children}</table>

export const TableHeader = ({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) => <thead className={className}>{children}</thead>

export const TableBody = ({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) => <tbody className={className}>{children}</tbody>

export const TableRow = ({ 
  children, 
  className,
  key
}: { 
  children?: React.ReactNode, 
  className?: string,
  key?: string | number
}) => <tr className={className} key={key}>{children}</tr>

export const TableHead = ({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) => <th className={className}>{children}</th>

export const TableCell = ({ 
  children, 
  className 
}: { 
  children?: React.ReactNode, 
  className?: string 
}) => <td className={className}>{children}</td>
