import { Pencil, Search, Trash2, UserPlus } from 'lucide-react'
import { useMemo, useState, type MouseEvent } from 'react'
import { PageHeader } from '../components/layout/PageHeader'
import { DataTable, type DataTableColumn } from '../components/tables'
import { Avatar } from '../components/ui/Avatar'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { UserModal } from '../components/widgets/UserModal'
import {
  mockUsers,
  roleFilterOptions,
  statusFilterOptions,
  type RoleFilter,
  type StatusFilter,
  type User,
  type UserRole,
} from '../data/mockUsers'
import { cn } from '../utils/cn'

function getRoleBadgeVariant(role: UserRole) {
  switch (role) {
    case 'Admin':
      return 'info' as const
    case 'Editor':
      return 'warning' as const
    case 'Viewer':
      return 'neutral' as const
  }
}

/**
 * Team members page with filters, user table, and edit modal.
 */
export function UsersPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('All')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All')
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openUserModal = (user: User) => {
    setSelectedUser(user)
    setIsModalOpen(true)
  }

  const closeUserModal = () => {
    setIsModalOpen(false)
    setSelectedUser(null)
  }

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return mockUsers.filter((user) => {
      const matchesSearch =
        !query ||
        user.name.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)

      const matchesRole = roleFilter === 'All' || user.role === roleFilter
      const matchesStatus =
        statusFilter === 'All' || user.status === statusFilter

      return matchesSearch && matchesRole && matchesStatus
    })
  }, [searchQuery, roleFilter, statusFilter])

  const columns: DataTableColumn<User>[] = useMemo(
    () => [
      {
        key: 'name',
        label: 'User',
        sortable: true,
        priority: 'always',
        render: (row) => (
          <div className="flex items-center gap-3">
            <Avatar name={row.name} size="sm" status={row.status === 'Active' ? 'online' : 'offline'} />
            <div className="min-w-0">
              <p className="truncate font-medium text-text-primary dark:text-text-primary">
                {row.name}
              </p>
              <p className="truncate text-xs text-text-secondary dark:text-text-secondary">
                {row.email}
              </p>
            </div>
          </div>
        ),
      },
      {
        key: 'role',
        label: 'Role',
        sortable: true,
        priority: 'md',
        render: (row) => (
          <Badge variant={getRoleBadgeVariant(row.role)}>{row.role}</Badge>
        ),
      },
      {
        key: 'status',
        label: 'Status',
        sortable: true,
        priority: 'md',
        render: (row) => (
          <Badge variant={row.status === 'Active' ? 'success' : 'neutral'}>
            {row.status}
          </Badge>
        ),
      },
      {
        key: 'joinedDate',
        label: 'Joined',
        sortable: true,
        priority: 'lg',
      },
      {
        key: 'lastActive',
        label: 'Last Active',
        sortable: true,
        priority: 'lg',
      },
      {
        key: 'id',
        label: 'Actions',
        priority: 'always',
        render: (row) => (
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={`Edit ${row.name}`}
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.stopPropagation()
                openUserModal(row)
              }}
              className={cn(
                'inline-flex items-center justify-center rounded-lg p-2',
                'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-accent',
                'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-accent',
              )}
            >
              <Pencil className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={`Delete ${row.name}`}
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                event.stopPropagation()
              }}
              className={cn(
                'inline-flex items-center justify-center rounded-lg p-2',
                'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-danger',
                'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-danger',
              )}
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
          </div>
        ),
      },
    ],
    [],
  )

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Team Members">
        <Button variant="primary" leftIcon={<UserPlus className="size-4" aria-hidden="true" />}>
          Invite User
        </Button>
      </PageHeader>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary dark:text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search by name or email..."
            aria-label="Search team members"
            className={cn(
              'h-10 w-full rounded-lg border border-border bg-bg-primary pl-9 pr-3 text-sm',
              'text-text-primary placeholder:text-text-secondary outline-none',
              'transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20',
              'dark:border-border dark:bg-bg-primary dark:text-text-primary dark:placeholder:text-text-secondary',
              'lg:max-w-sm',
            )}
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value as RoleFilter)}
            aria-label="Filter by role"
            className={cn(
              'h-10 rounded-lg border border-border bg-bg-primary px-3 text-sm',
              'text-text-primary outline-none transition-colors',
              'focus:border-accent focus:ring-2 focus:ring-accent/20',
              'dark:border-border dark:bg-bg-primary dark:text-text-primary',
            )}
          >
            {roleFilterOptions.map((option) => (
              <option key={option} value={option}>
                {option === 'All' ? 'All Roles' : option}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
            aria-label="Filter by status"
            className={cn(
              'h-10 rounded-lg border border-border bg-bg-primary px-3 text-sm',
              'text-text-primary outline-none transition-colors',
              'focus:border-accent focus:ring-2 focus:ring-accent/20',
              'dark:border-border dark:bg-bg-primary dark:text-text-primary',
            )}
          >
            {statusFilterOptions.map((option) => (
              <option key={option} value={option}>
                {option === 'All' ? 'All Statuses' : option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={filteredUsers}
        showSearch={false}
        onRowClick={openUserModal}
        emptyMessage="No team members match your filters."
      />

      <UserModal
        isOpen={isModalOpen}
        user={selectedUser}
        onClose={closeUserModal}
      />
    </div>
  )
}

export default UsersPage
