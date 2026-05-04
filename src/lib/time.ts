const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

export function formatRelative(iso: string): string {
  const t = new Date(iso).getTime()
  if (Number.isNaN(t)) return '—'
  const diffSec = Math.round((t - Date.now()) / 1000)
  const abs = Math.abs(diffSec)
  const sign = diffSec > 0 ? 1 : -1
  if (abs < 60) return rtf.format(Math.round(diffSec / 1), 'second')
  if (abs < 3600) return rtf.format(sign * Math.round(abs / 60), 'minute')
  if (abs < 86400) return rtf.format(sign * Math.round(abs / 3600), 'hour')
  if (abs < 86400 * 30) return rtf.format(sign * Math.round(abs / 86400), 'day')
  if (abs < 86400 * 365) return rtf.format(sign * Math.round(abs / (86400 * 30)), 'month')
  return rtf.format(sign * Math.round(abs / (86400 * 365)), 'year')
}

export function hoursAgoIso(hours: number): string {
  return new Date(Date.now() - hours * 3600 * 1000).toISOString()
}

export function newId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID()
  }
  return `id_${Math.random().toString(36).slice(2)}_${Date.now().toString(36)}`
}
