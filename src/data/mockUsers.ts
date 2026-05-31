export type UserRole = 'Admin' | 'Editor' | 'Viewer'
export type UserStatus = 'Active' | 'Inactive'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  joinedDate: string
  lastActive: string
}

export const userRoles: UserRole[] = ['Admin', 'Editor', 'Viewer']
export const userStatuses: UserStatus[] = ['Active', 'Inactive']

export const mockUsers: User[] = [
  {
    id: 'usr-001',
    name: 'Alex Johnson',
    email: 'alex.johnson@saasify.io',
    role: 'Admin',
    status: 'Active',
    joinedDate: 'Jan 8, 2024',
    lastActive: '2 hours ago',
  },
  {
    id: 'usr-002',
    name: 'Sarah Chen',
    email: 'sarah.chen@saasify.io',
    role: 'Admin',
    status: 'Active',
    joinedDate: 'Feb 14, 2024',
    lastActive: '15 minutes ago',
  },
  {
    id: 'usr-003',
    name: 'Marcus Williams',
    email: 'marcus.w@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Mar 3, 2024',
    lastActive: '1 hour ago',
  },
  {
    id: 'usr-004',
    name: 'Emily Rodriguez',
    email: 'emily.r@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Mar 21, 2024',
    lastActive: 'Yesterday',
  },
  {
    id: 'usr-005',
    name: 'James Okonkwo',
    email: 'james.okonkwo@saasify.io',
    role: 'Viewer',
    status: 'Inactive',
    joinedDate: 'Apr 2, 2024',
    lastActive: 'Nov 28, 2024',
  },
  {
    id: 'usr-006',
    name: 'Priya Patel',
    email: 'priya.patel@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Apr 18, 2024',
    lastActive: '30 minutes ago',
  },
  {
    id: 'usr-007',
    name: 'Daniel Kim',
    email: 'daniel.kim@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'May 6, 2024',
    lastActive: '4 hours ago',
  },
  {
    id: 'usr-008',
    name: 'Olivia Martinez',
    email: 'olivia.m@saasify.io',
    role: 'Admin',
    status: 'Active',
    joinedDate: 'May 22, 2024',
    lastActive: 'Just now',
  },
  {
    id: 'usr-009',
    name: 'Ryan Thompson',
    email: 'ryan.thompson@saasify.io',
    role: 'Editor',
    status: 'Inactive',
    joinedDate: 'Jun 4, 2024',
    lastActive: 'Oct 12, 2024',
  },
  {
    id: 'usr-010',
    name: 'Hannah Becker',
    email: 'hannah.becker@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'Jun 19, 2024',
    lastActive: '3 days ago',
  },
  {
    id: 'usr-011',
    name: 'Lucas Nguyen',
    email: 'lucas.nguyen@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Jul 7, 2024',
    lastActive: '5 hours ago',
  },
  {
    id: 'usr-012',
    name: 'Sophie Laurent',
    email: 'sophie.laurent@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'Jul 24, 2024',
    lastActive: '1 day ago',
  },
  {
    id: 'usr-013',
    name: 'Ethan Brooks',
    email: 'ethan.brooks@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Aug 5, 2024',
    lastActive: '45 minutes ago',
  },
  {
    id: 'usr-014',
    name: 'Mia Johansson',
    email: 'mia.johansson@saasify.io',
    role: 'Viewer',
    status: 'Inactive',
    joinedDate: 'Aug 16, 2024',
    lastActive: 'Sep 30, 2024',
  },
  {
    id: 'usr-015',
    name: 'Noah Sullivan',
    email: 'noah.sullivan@saasify.io',
    role: 'Admin',
    status: 'Active',
    joinedDate: 'Sep 2, 2024',
    lastActive: '20 minutes ago',
  },
  {
    id: 'usr-016',
    name: 'Aisha Rahman',
    email: 'aisha.rahman@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Sep 18, 2024',
    lastActive: '6 hours ago',
  },
  {
    id: 'usr-017',
    name: 'Chris O\'Brien',
    email: 'chris.obrien@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'Oct 1, 2024',
    lastActive: '2 days ago',
  },
  {
    id: 'usr-018',
    name: 'Yuki Tanaka',
    email: 'yuki.tanaka@saasify.io',
    role: 'Editor',
    status: 'Inactive',
    joinedDate: 'Oct 14, 2024',
    lastActive: 'Nov 5, 2024',
  },
  {
    id: 'usr-019',
    name: 'Isabella Costa',
    email: 'isabella.costa@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'Oct 27, 2024',
    lastActive: '12 hours ago',
  },
  {
    id: 'usr-020',
    name: 'Benjamin Hayes',
    email: 'benjamin.hayes@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Nov 8, 2024',
    lastActive: '8 hours ago',
  },
  {
    id: 'usr-021',
    name: 'Chloe Anderson',
    email: 'chloe.anderson@saasify.io',
    role: 'Viewer',
    status: 'Inactive',
    joinedDate: 'Nov 15, 2024',
    lastActive: 'Dec 1, 2024',
  },
  {
    id: 'usr-022',
    name: 'David Müller',
    email: 'david.muller@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Nov 22, 2024',
    lastActive: '3 hours ago',
  },
  {
    id: 'usr-023',
    name: 'Fatima Al-Hassan',
    email: 'fatima.alhassan@saasify.io',
    role: 'Viewer',
    status: 'Active',
    joinedDate: 'Dec 3, 2024',
    lastActive: '1 hour ago',
  },
  {
    id: 'usr-024',
    name: 'George Papadopoulos',
    email: 'george.p@saasify.io',
    role: 'Editor',
    status: 'Active',
    joinedDate: 'Dec 10, 2024',
    lastActive: '25 minutes ago',
  },
  {
    id: 'usr-025',
    name: 'Nina Kowalski',
    email: 'nina.kowalski@saasify.io',
    role: 'Viewer',
    status: 'Inactive',
    joinedDate: 'Dec 18, 2024',
    lastActive: 'Dec 20, 2024',
  },
]

export const roleFilterOptions = ['All', ...userRoles] as const
export const statusFilterOptions = ['All', ...userStatuses] as const

export type RoleFilter = (typeof roleFilterOptions)[number]
export type StatusFilter = (typeof statusFilterOptions)[number]
