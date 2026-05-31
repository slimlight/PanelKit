import { Clock, Eye, MousePointerClick } from 'lucide-react'
import { useState } from 'react'
import { AreaChart, BarChart } from '../components/charts'
import { PageHeader } from '../components/layout/PageHeader'
import { DataTable, type DataTableColumn } from '../components/tables'
import { Button } from '../components/ui/Button'
import { StatCard } from '../components/widgets/StatCard'
import {
  analyticsStatCards,
  CHART_ACCENT_COLOR,
  CHART_SECONDARY_COLOR,
  dailyActiveUsers,
  dateRangeOptions,
  monthlySignups,
  revenueByPlan,
  topPages,
  type DateRangeOption,
  type TopPage,
} from '../data/mockAnalytics'

const statIcons = [Eye, Clock, MousePointerClick]

const topPagesColumns: DataTableColumn<TopPage>[] = [
  {
    key: 'url',
    label: 'Page URL',
    sortable: true,
    priority: 'always',
    render: (row) => (
      <span className="font-medium text-accent dark:text-accent">{row.url}</span>
    ),
  },
  {
    key: 'views',
    label: 'Views',
    sortable: true,
    priority: 'always',
    render: (row) => row.views.toLocaleString(),
  },
  {
    key: 'uniqueVisitors',
    label: 'Unique Visitors',
    sortable: true,
    priority: 'md',
    render: (row) => row.uniqueVisitors.toLocaleString(),
  },
  {
    key: 'avgTime',
    label: 'Avg Time',
    sortable: true,
    priority: 'lg',
  },
  {
    key: 'bounceRate',
    label: 'Bounce Rate',
    sortable: true,
    priority: 'lg',
  },
]

/**
 * Analytics page with metric cards, charts, and top pages table.
 */
export function AnalyticsPage() {
  const [selectedRange, setSelectedRange] = useState<DateRangeOption>('30D')

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Analytics"
        subtitle="Track your key metrics over time"
      />

      <div className="flex flex-wrap gap-2">
        {dateRangeOptions.map((range) => (
          <Button
            key={range}
            variant={selectedRange === range ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => setSelectedRange(range)}
          >
            {range}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {analyticsStatCards.map((stat, index) => {
          const Icon = statIcons[index]
          return (
            <StatCard
              key={stat.title}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              changeType={stat.changeType}
              icon={<Icon className="size-5" aria-hidden="true" />}
            />
          )
        })}
      </div>

      <BarChart
        data={monthlySignups}
        dataKey="signups"
        xKey="month"
        color={CHART_ACCENT_COLOR}
        height={320}
        title="Monthly Signups"
        subtitle="New user registrations over the last 12 months"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AreaChart
          data={dailyActiveUsers}
          dataKey="users"
          xKey="day"
          color={CHART_ACCENT_COLOR}
          height={300}
          title="Daily Active Users"
          subtitle="Last 30 days"
        />
        <BarChart
          data={revenueByPlan}
          dataKey="revenue"
          xKey="plan"
          color={CHART_SECONDARY_COLOR}
          height={300}
          title="Revenue by Plan"
          subtitle="Monthly recurring revenue by tier"
        />
      </div>

      <section className="flex flex-col gap-4">
        <h3 className="text-lg font-medium text-text-primary dark:text-text-primary">
          Top Pages
        </h3>
        <DataTable
          columns={topPagesColumns}
          data={topPages}
          emptyMessage="No page data available for this period."
        />
      </section>
    </div>
  )
}

export default AnalyticsPage
