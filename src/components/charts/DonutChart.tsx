import { useMemo } from 'react'
import { Cell, Pie, PieChart as RechartsPieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { cn } from '../../utils/cn'

export interface DonutChartDataItem {
  name: string
  value: number
  color: string
}

export interface DonutChartProps {
  data: DonutChartDataItem[]
  height: number
  title?: string
  subtitle?: string
  isLoading?: boolean
  className?: string
}

interface DonutChartTooltipProps {
  active?: boolean
  payload?: Array<{ name?: string; value?: number; payload?: DonutChartDataItem }>
}

function DonutChartTooltip({ active, payload }: DonutChartTooltipProps) {
  if (!active || !payload?.length) {
    return null
  }

  const item = payload[0]

  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-bg-secondary px-3 py-2 shadow-lg',
        'dark:border-border dark:bg-bg-secondary',
      )}
    >
      <p className="text-xs text-text-secondary dark:text-text-secondary">
        {item.name}
      </p>
      <p className="text-sm font-semibold text-text-primary dark:text-text-primary">
        {item.value}
      </p>
    </div>
  )
}

function ChartHeader({
  title,
  subtitle,
}: {
  title?: string
  subtitle?: string
}) {
  if (!title && !subtitle) {
    return null
  }

  return (
    <div className="mb-4">
      {title && (
        <h3 className="text-lg font-medium text-text-primary dark:text-text-primary">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="mt-0.5 text-sm text-text-secondary dark:text-text-secondary">
          {subtitle}
        </p>
      )}
    </div>
  )
}

function ChartSkeleton({ height }: { height: number }) {
  return (
    <div
      className="animate-pulse rounded-lg bg-gray-200 dark:bg-gray-700"
      style={{ height }}
    />
  )
}

function formatTotal(value: number): string {
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value)
}

/**
 * Donut chart wrapper with center total label and custom legend.
 * Responsive and theme-aware for use across dashboard pages.
 */
export function DonutChart({
  data,
  height,
  title,
  subtitle,
  isLoading = false,
  className,
}: DonutChartProps) {
  const total = useMemo(
    () => data.reduce((sum, item) => sum + item.value, 0),
    [data],
  )

  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-bg-secondary p-6',
        'dark:border-border dark:bg-bg-secondary',
        className,
      )}
    >
      <ChartHeader title={title} subtitle={subtitle} />

      {isLoading ? (
        <ChartSkeleton height={height} />
      ) : (
        <>
          <div className="relative" style={{ height }}>
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Tooltip content={<DonutChartTooltip />} />
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius="62%"
                  outerRadius="82%"
                  paddingAngle={2}
                  stroke="var(--color-bg-secondary)"
                  strokeWidth={2}
                >
                  {data.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
              </RechartsPieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-semibold text-text-primary dark:text-text-primary">
                {formatTotal(total)}
              </span>
              <span className="text-xs text-text-secondary dark:text-text-secondary">
                Total
              </span>
            </div>
          </div>

          <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {data.map((item) => (
              <li key={item.name} className="flex items-center gap-2">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span className="text-sm text-text-secondary dark:text-text-secondary">
                  {item.name}
                </span>
                <span className="text-sm font-medium text-text-primary dark:text-text-primary">
                  {formatTotal(item.value)}
                </span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
