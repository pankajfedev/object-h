import type { StoredActivity } from '../types/domain'

export function aggregateCityChart(activities: StoredActivity[]) {
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata']
  const rows = cities.map((city) => ({
    city,
    completed: 0,
    pending: 0,
    inProgress: 0,
    overdue: 0,
  }))
  const idx = Object.fromEntries(rows.map((r, i) => [r.city, i])) as Record<string, number>
  for (const a of activities) {
    const i = idx[a.city]
    if (i === undefined) continue
    if (a.status === 'Completed' || a.status === 'Active') rows[i].completed++
    else if (a.status === 'Pending') rows[i].pending++
    else if (a.status === 'Processing') rows[i].inProgress++
    else if (a.status === 'Overdue') rows[i].overdue++
  }
  return rows
}
