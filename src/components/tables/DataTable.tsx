import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Search,
} from 'lucide-react'
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { cn } from '../../utils/cn'

const PAGE_SIZE = 10
const SKELETON_ROWS = 5

export type ColumnPriority = 'always' | 'md' | 'lg'

export interface DataTableColumn<T> {
  key: keyof T & string
  label: string
  render?: (row: T) => ReactNode
  sortable?: boolean
  priority?: ColumnPriority
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  data: T[]
  isLoading?: boolean
  emptyMessage?: string
  onRowClick?: (row: T) => void
  showSearch?: boolean
  className?: string
}

type SortDirection = 'asc' | 'desc'

const priorityClass: Record<ColumnPriority, string> = {
  always: '',
  md: 'hidden md:table-cell',
  lg: 'hidden lg:table-cell',
}

function compareValues(
  a: unknown,
  b: unknown,
  direction: SortDirection,
): number {
  const multiplier = direction === 'asc' ? 1 : -1

  if (a == null && b == null) {
    return 0
  }
  if (a == null) {
    return 1 * multiplier
  }
  if (b == null) {
    return -1 * multiplier
  }

  if (typeof a === 'number' && typeof b === 'number') {
    return (a - b) * multiplier
  }

  return String(a).localeCompare(String(b), undefined, { numeric: true }) * multiplier
}

function getPageNumbers(currentPage: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1)
  }

  const pages: (number | 'ellipsis')[] = [1]

  if (currentPage > 3) {
    pages.push('ellipsis')
  }

  const start = Math.max(2, currentPage - 1)
  const end = Math.min(totalPages - 1, currentPage + 1)

  for (let page = start; page <= end; page += 1) {
    pages.push(page)
  }

  if (currentPage < totalPages - 2) {
    pages.push('ellipsis')
  }

  pages.push(totalPages)
  return pages
}

interface SortableHeaderProps<T> {
  column: DataTableColumn<T>
  sortKey: keyof T & string | null
  sortDirection: SortDirection
  onSort: (key: keyof T & string) => void
}

function SortableHeader<T>({
  column,
  sortKey,
  sortDirection,
  onSort,
}: SortableHeaderProps<T>) {
  const isActive = sortKey === column.key
  const SortIcon = isActive
    ? sortDirection === 'asc'
      ? ArrowUp
      : ArrowDown
    : ArrowUpDown

  if (!column.sortable) {
    return <span>{column.label}</span>
  }

  return (
    <button
      type="button"
      onClick={() => onSort(column.key)}
      className={cn(
        'inline-flex items-center gap-1.5 transition-colors',
        'text-text-secondary hover:text-text-primary dark:text-text-secondary dark:hover:text-text-primary',
        isActive && 'text-text-primary dark:text-text-primary',
      )}
    >
      {column.label}
      <SortIcon className="size-3.5 shrink-0" aria-hidden="true" />
    </button>
  )
}

/**
 * Generic data table with sorting, search, pagination, and responsive columns.
 * Supports loading skeletons, empty states, and optional row click handlers.
 */
export function DataTable<T extends object>({
  columns,
  data,
  isLoading = false,
  emptyMessage = 'No results found.',
  onRowClick,
  showSearch = true,
  className,
}: DataTableProps<T>) {
  const [searchQuery, setSearchQuery] = useState('')
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(null)
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc')
  const [currentPage, setCurrentPage] = useState(1)

  const handleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'))
      return
    }

    setSortKey(key)
    setSortDirection('asc')
  }

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, sortKey, sortDirection, data.length])

  const filteredData = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    if (!query) {
      return data
    }

    return data.filter((row) => {
      const searchable = columns
        .map((column) => {
          const value = row[column.key]
          return String(value ?? '')
        })
        .join(' ')
        .toLowerCase()

      return searchable.includes(query)
    })
  }, [columns, data, searchQuery])

  const sortedData = useMemo(() => {
    if (!sortKey) {
      return filteredData
    }

    return [...filteredData].sort((rowA, rowB) =>
      compareValues(rowA[sortKey], rowB[sortKey], sortDirection),
    )
  }, [filteredData, sortDirection, sortKey])

  const totalPages = Math.max(1, Math.ceil(sortedData.length / PAGE_SIZE))
  const safePage = Math.min(currentPage, totalPages)

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages)
    }
  }, [currentPage, totalPages])

  const paginatedData = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return sortedData.slice(start, start + PAGE_SIZE)
  }, [safePage, sortedData])

  const pageNumbers = getPageNumbers(safePage, totalPages)

  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-bg-secondary',
        'dark:border-border dark:bg-bg-secondary',
        className,
      )}
    >
      {showSearch && (
        <div className="border-b border-border p-4 dark:border-border">
          <div className="relative max-w-sm">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-text-secondary dark:text-text-secondary"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search..."
              aria-label="Search table"
              className={cn(
                'h-10 w-full rounded-lg border border-border bg-bg-primary pl-9 pr-3 text-sm',
                'text-text-primary placeholder:text-text-secondary outline-none',
                'transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20',
                'dark:border-border dark:bg-bg-primary dark:text-text-primary dark:placeholder:text-text-secondary',
              )}
            />
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border dark:border-border">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'px-4 py-3 text-xs font-semibold uppercase tracking-wide',
                    priorityClass[column.priority ?? 'always'],
                  )}
                >
                  <SortableHeader
                    column={column}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                  />
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              Array.from({ length: SKELETON_ROWS }).map((_, rowIndex) => (
                <tr
                  key={`skeleton-${rowIndex}`}
                  className="border-b border-border last:border-b-0 dark:border-border"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        'px-4 py-3',
                        priorityClass[column.priority ?? 'always'],
                      )}
                    >
                      <div className="h-4 animate-pulse rounded bg-gray-200 dark:bg-gray-700" />
                    </td>
                  ))}
                </tr>
              ))
            ) : paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-16">
                  <div className="flex flex-col items-center justify-center gap-3 text-center">
                    <Inbox
                      className="size-10 text-text-secondary dark:text-text-secondary"
                      aria-hidden="true"
                    />
                    <p className="text-sm text-text-secondary dark:text-text-secondary">
                      {emptyMessage}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    'border-b border-border transition-colors last:border-b-0 dark:border-border',
                    'hover:bg-bg-tertiary dark:hover:bg-bg-tertiary',
                    onRowClick && 'cursor-pointer',
                  )}
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={cn(
                        'px-4 py-3 text-text-primary dark:text-text-primary',
                        priorityClass[column.priority ?? 'always'],
                      )}
                    >
                      {column.render
                        ? column.render(row)
                        : String(row[column.key] ?? '')}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {!isLoading && sortedData.length > 0 && (
        <div className="flex flex-col gap-3 border-t border-border px-4 py-3 sm:flex-row sm:items-center sm:justify-between dark:border-border">
          <p className="text-xs text-text-secondary dark:text-text-secondary">
            Showing {(safePage - 1) * PAGE_SIZE + 1}–
            {Math.min(safePage * PAGE_SIZE, sortedData.length)} of {sortedData.length}
          </p>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={safePage === 1}
              aria-label="Previous page"
              className={cn(
                'inline-flex items-center justify-center rounded-lg p-2',
                'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
                'disabled:pointer-events-none disabled:opacity-40',
                'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
              )}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>

            {pageNumbers.map((page, index) =>
              page === 'ellipsis' ? (
                <span
                  key={`ellipsis-${index}`}
                  className="px-2 text-text-secondary dark:text-text-secondary"
                >
                  …
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Page ${page}`}
                  aria-current={page === safePage ? 'page' : undefined}
                  className={cn(
                    'inline-flex min-w-9 items-center justify-center rounded-lg px-2 py-1.5 text-sm font-medium transition-colors',
                    page === safePage
                      ? 'bg-accent text-white dark:bg-accent'
                      : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
                  )}
                >
                  {page}
                </button>
              ),
            )}

            <button
              type="button"
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
              disabled={safePage === totalPages}
              aria-label="Next page"
              className={cn(
                'inline-flex items-center justify-center rounded-lg p-2',
                'text-text-secondary transition-colors hover:bg-bg-tertiary hover:text-text-primary',
                'disabled:pointer-events-none disabled:opacity-40',
                'dark:text-text-secondary dark:hover:bg-bg-tertiary dark:hover:text-text-primary',
              )}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
