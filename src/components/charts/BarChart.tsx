import {
  Bar,
  BarChart as RechartsBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { cn } from '../../utils/cn'

type ChartDataPoint = Record<string, string | number>

export interface BarChartProps {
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

interface BarChartTooltipProps {
  active?: boolean
  payload?: Array<{ value?: number | string }>
  label?: string
}

function BarChartTooltip({ active, payload, label }: BarChartTooltipProps) {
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
 * Bar chart wrapper with rounded bar tops and custom tooltip.
 * Responsive and theme-aware for use across dashboard pages.
 */
export function BarChart({
  data,
  dataKey,
  xKey,
  color,
  height,
  title,
  subtitle,
  isLoading = false,
  className,
}: BarChartProps) {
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
          <RechartsBarChart
            data={data}
            margin={{ top: 8, right: 8, left: 0, bottom: 0 }}
          >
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

            <Tooltip
              content={<BarChartTooltip />}
              cursor={{ fill: color, fillOpacity: 0.08 }}
            />

            <Bar
              dataKey={dataKey}
              fill={color}
              radius={[6, 6, 0, 0]}
              maxBarSize={48}
            />
          </RechartsBarChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
