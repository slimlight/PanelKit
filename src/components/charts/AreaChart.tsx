import { useId } from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '../../utils/cn'

type ChartDataPoint = Record<string, string | number>

export interface AreaChartProps {
  data: ChartDataPoint[]
  dataKey: string
  xKey: string
  color: string
  height: number
  title?: string
  subtitle?: string
  isLoading?: boolean
  className?: string
}

interface AreaChartTooltipProps {
  active?: boolean
  payload?: Array<{ value?: number | string }>
  label?: string
}

function AreaChartTooltip({ active, payload, label }: AreaChartTooltipProps) {
  if (!active || !payload?.length) {
    return null
  }

  return (
    <div
      className={cn(
        'rounded-lg border border-border bg-bg-secondary px-3 py-2 shadow-lg',
        'dark:border-border dark:bg-bg-secondary',
      )}
    >
      {label && (
        <p className="text-xs text-text-secondary dark:text-text-secondary">
          {label}
        </p>
      )}
      <p className="text-sm font-semibold text-text-primary dark:text-text-primary">
        {payload[0].value}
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

/**
 * Area chart wrapper with smooth curve, gradient fill, and custom tooltip.
 * Responsive and theme-aware for use across dashboard pages.
 */
export function AreaChart({
  data,
  dataKey,
  xKey,
  color,
  height,
  title,
  subtitle,
  isLoading = false,
  className,
}: AreaChartProps) {
  const gradientId = useId().replace(/:/g, '')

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
        <ResponsiveContainer width="100%" height={height}>
          <RechartsAreaChart
            data={data}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>

            <XAxis
              dataKey={xKey}
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'var(--color-text-secondary)', fontSize: 12 }}
              width={36}
            />

            <Tooltip content={<AreaChartTooltip />} cursor={{ stroke: color, strokeOpacity: 0.2 }} />

            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              dot={false}
              activeDot={{ r: 4, fill: color, stroke: 'var(--color-bg-secondary)', strokeWidth: 2 }}
            />
          </RechartsAreaChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
