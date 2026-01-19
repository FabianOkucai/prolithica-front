export interface Employee {
  id: string
  name: string
  email: string
  department: string
  role: string
  status: 'Available' | 'Unavailable' | 'Coming late' | 'Out-of-office'
  initials: string
  joinDate: string
  phone?: string
}

export interface Team {
  id: string
  name: string
  description: string
  leader: string
  leaderId: string
  members: string[]
  department: string
  projects: number
  status: 'Active' | 'Inactive'
}

export interface Project {
  id: string
  name: string
  description: string
  status: 'Active' | 'Completed' | 'On Hold' | 'Planning' | 'In Progress' | 'Overdue'
  teamId: string
  startDate?: string
  deadline: string
  progress: number
  priority: 'Low' | 'Medium' | 'High'
  category: string
  team: string[] // Array of member initials/names for display
}

export const employees: Employee[] = [
  { id: '1', name: 'John K. Muthui', email: 'j.muthui@parliament.go.ke', department: 'Budget', role: 'Committee Chair', status: 'Available', initials: 'JM', joinDate: '2020-01-15' },
  { id: '2', name: 'Sarah Wanjiku', email: 's.wanjiku@parliament.go.ke', department: 'Finance', role: 'Team Lead', status: 'Available', initials: 'SW', joinDate: '2019-03-20' },
  { id: '3', name: 'David Kiprotich', email: 'd.kiprotich@parliament.go.ke', department: 'Legal', role: 'Legal Advisor', status: 'Unavailable', initials: 'DK', joinDate: '2021-06-10' },
  { id: '4', name: 'Mary Njeri', email: 'm.njeri@parliament.go.ke', department: 'Admin', role: 'Admin Manager', status: 'Available', initials: 'MN', joinDate: '2018-09-05' },
  { id: '5', name: 'Peter Kamau', email: 'p.kamau@parliament.go.ke', department: 'Budget', role: 'Budget Analyst', status: 'Coming late', initials: 'PK', joinDate: '2022-01-12' },
  { id: '6', name: 'Lucy Wambui', email: 'l.wambui@parliament.go.ke', department: 'Finance', role: 'Financial Officer', status: 'Available', initials: 'LW', joinDate: '2020-11-08' },
  { id: '7', name: 'Robert Ochieng', email: 'r.ochieng@parliament.go.ke', department: 'Legal', role: 'Legal Assistant', status: 'Out-of-office', initials: 'RO', joinDate: '2021-04-15' },
  { id: '8', name: 'Teresa Mwangi', email: 't.mwangi@parliament.go.ke', department: 'Admin', role: 'Secretary', status: 'Available', initials: 'TM', joinDate: '2019-07-22' },
  { id: '9', name: 'Anthony Bett', email: 'a.bett@parliament.go.ke', department: 'Budget', role: 'Financial Analyst', status: 'Available', initials: 'AB', joinDate: '2022-03-01' },
  { id: '10', name: 'Catherine Dulo', email: 'c.dulo@parliament.go.ke', department: 'Finance', role: 'Accountant', status: 'Available', initials: 'CD', joinDate: '2020-05-18' }
]

export const teams: Team[] = [
  { id: '1', name: 'Budget Committee', description: 'Responsible for budget planning and allocation', leader: 'John K. Muthui', leaderId: '1', members: ['1', '5', '9'], department: 'Budget', projects: 3, status: 'Active' },
  { id: '2', name: 'Finance Team', description: 'Financial oversight and reporting', leader: 'Sarah Wanjiku', leaderId: '2', members: ['2', '6', '10'], department: 'Finance', projects: 2, status: 'Active' },
  { id: '3', name: 'Legal Affairs', description: 'Legal compliance and documentation', leader: 'David Kiprotich', leaderId: '3', members: ['3', '7'], department: 'Legal', projects: 4, status: 'Active' },
  { id: '4', name: 'Administrative Support', description: 'General administrative and support services', leader: 'Mary Njeri', leaderId: '4', members: ['4', '8'], department: 'Admin', projects: 1, status: 'Active' }
]

export const projects: Project[] = [
  { id: '1', name: 'Annual Budget Review', description: 'Comprehensive review of the annual parliamentary budget', status: 'In Progress', teamId: '1', startDate: '2024-01-15', deadline: '2024-12-15', progress: 65, priority: 'High', category: 'Finance', team: ['JM', 'PK', 'AB'] },
  { id: '2', name: 'Financial Audit 2024', description: 'Complete financial audit for the current fiscal year', status: 'In Progress', teamId: '2', startDate: '2024-02-01', deadline: '2024-12-31', progress: 40, priority: 'High', category: 'Finance', team: ['SW', 'LW', 'CD'] },
  { id: '3', name: 'Legal Compliance Framework', description: 'Develop new legal compliance procedures', status: 'Completed', teamId: '3', startDate: '2024-01-20', deadline: '2024-06-30', progress: 100, priority: 'Medium', category: 'Legal', team: ['DK', 'RO'] }
]


export const getEmployeeById = (id: string) => employees.find(emp => emp.id === id)
export const getEmployeesByTeam = (teamId: string) => {
  const team = teams.find(t => t.id === teamId)
  return team ? team.members.map(id => getEmployeeById(id)).filter(Boolean) : []
}
export const getEmployeesByStatus = (status: Employee['status']) => employees.filter(emp => emp.status === status)
export const getAttendanceStats = () => ({
  available: getEmployeesByStatus('Available').length,
  unavailable: getEmployeesByStatus('Unavailable').length,
  comingLate: getEmployeesByStatus('Coming late').length,
  outOfOffice: getEmployeesByStatus('Out-of-office').length,
  total: employees.length
})
