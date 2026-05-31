export const analyticsStatCards = [
  {
    title: 'Page Views',
    value: '128,420',
    change: '+12.4% vs last period',
    changeType: 'positive' as const,
  },
  {
    title: 'Avg Session',
    value: '4m 32s',
    change: '+8.1% vs last period',
    changeType: 'positive' as const,
  },
  {
    title: 'Bounce Rate',
    value: '38.2%',
    change: '-2.3% vs last period',
    changeType: 'positive' as const,
  },
]

export const monthlySignups = [
  { month: 'Jan', signups: 842 },
  { month: 'Feb', signups: 915 },
  { month: 'Mar', signups: 1034 },
  { month: 'Apr', signups: 978 },
  { month: 'May', signups: 1120 },
  { month: 'Jun', signups: 1248 },
  { month: 'Jul', signups: 1186 },
  { month: 'Aug', signups: 1312 },
  { month: 'Sep', signups: 1274 },
  { month: 'Oct', signups: 1398 },
  { month: 'Nov', signups: 1456 },
  { month: 'Dec', signups: 1524 },
]

export const dailyActiveUsers = [
  { day: 'May 2', users: 2840 },
  { day: 'May 3', users: 2912 },
  { day: 'May 4', users: 2768 },
  { day: 'May 5', users: 3024 },
  { day: 'May 6', users: 3186 },
  { day: 'May 7', users: 2940 },
  { day: 'May 8', users: 3056 },
  { day: 'May 9', users: 3224 },
  { day: 'May 10', users: 3318 },
  { day: 'May 11', users: 3092 },
  { day: 'May 12', users: 2984 },
  { day: 'May 13', users: 3146 },
  { day: 'May 14', users: 3288 },
  { day: 'May 15', users: 3412 },
  { day: 'May 16', users: 3364 },
  { day: 'May 17', users: 3198 },
  { day: 'May 18', users: 3076 },
  { day: 'May 19', users: 3240 },
  { day: 'May 20', users: 3388 },
  { day: 'May 21', users: 3524 },
  { day: 'May 22', users: 3468 },
  { day: 'May 23', users: 3312 },
  { day: 'May 24', users: 3184 },
  { day: 'May 25', users: 3296 },
  { day: 'May 26', users: 3448 },
  { day: 'May 27', users: 3586 },
  { day: 'May 28', users: 3624 },
  { day: 'May 29', users: 3488 },
  { day: 'May 30', users: 3362 },
  { day: 'May 31', users: 3510 },
]

export const revenueByPlan = [
  { plan: 'Free', revenue: 0 },
  { plan: 'Starter', revenue: 18420 },
  { plan: 'Pro', revenue: 42680 },
  { plan: 'Enterprise', revenue: 91240 },
]

export interface TopPage {
  url: string
  views: number
  uniqueVisitors: number
  avgTime: string
  bounceRate: string
}

export const topPages: TopPage[] = [
  {
    url: '/dashboard',
    views: 48210,
    uniqueVisitors: 31480,
    avgTime: '5m 12s',
    bounceRate: '24.8%',
  },
  {
    url: '/pricing',
    views: 35640,
    uniqueVisitors: 28920,
    avgTime: '3m 48s',
    bounceRate: '41.2%',
  },
  {
    url: '/docs/getting-started',
    views: 28120,
    uniqueVisitors: 22460,
    avgTime: '6m 34s',
    bounceRate: '18.6%',
  },
  {
    url: '/blog/product-update-q2',
    views: 19840,
    uniqueVisitors: 16720,
    avgTime: '4m 02s',
    bounceRate: '52.4%',
  },
  {
    url: '/features/analytics',
    views: 17360,
    uniqueVisitors: 14180,
    avgTime: '3m 26s',
    bounceRate: '36.9%',
  },
  {
    url: '/login',
    views: 15820,
    uniqueVisitors: 13240,
    avgTime: '1m 54s',
    bounceRate: '12.3%',
  },
  {
    url: '/settings/billing',
    views: 12480,
    uniqueVisitors: 9860,
    avgTime: '2m 18s',
    bounceRate: '28.7%',
  },
  {
    url: '/support',
    views: 9640,
    uniqueVisitors: 8120,
    avgTime: '4m 44s',
    bounceRate: '31.5%',
  },
  {
    url: '/integrations',
    views: 8420,
    uniqueVisitors: 6980,
    avgTime: '3m 58s',
    bounceRate: '44.1%',
  },
  {
    url: '/changelog',
    views: 6180,
    uniqueVisitors: 5240,
    avgTime: '2m 46s',
    bounceRate: '47.8%',
  },
  {
    url: '/about',
    views: 4920,
    uniqueVisitors: 4680,
    avgTime: '1m 32s',
    bounceRate: '58.6%',
  },
  {
    url: '/careers',
    views: 3840,
    uniqueVisitors: 3520,
    avgTime: '2m 08s',
    bounceRate: '62.1%',
  },
]

export const dateRangeOptions = ['7D', '30D', '90D', '1Y'] as const

export type DateRangeOption = (typeof dateRangeOptions)[number]

export const CHART_ACCENT_COLOR = '#2563eb'

export const CHART_SECONDARY_COLOR = '#16a34a'
