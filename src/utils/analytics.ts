import { format, addDays, parseISO, isWithinInterval } from 'date-fns'
import { MoodRecord } from './storage'

// moods: Record<yyyy-MM-dd, MoodRecord>
export const aggregateMoods = (moods: Record<string,MoodRecord>, start: Date, end: Date) => {
  const res: Record<string, number> = {}
  Object.keys(moods).forEach(k => {
    try {
      const d = parseISO(k)
      if (isWithinInterval(d, { start, end })) {
        const e = moods[k]?.emoji
        if (e) res[e] = (res[e] || 0) + 1
      }
    } catch {}
  })
  return res
}

export const moodsForWeek = (moods: Record<string,MoodRecord>, refDate: Date = new Date()) => {
  const start = addDays(refDate, -6)
  const end = refDate
  return aggregateMoods(moods, start, end)
}



export type DayCount = { date: string; done: number; total: number }

// Tasks per day for the last `days` days (oldest first). A task counts on its `date`,
// or on the day it was created when it has no date.
export const tasksPerDay = (tasks: { date?: string; createdAt?: string; completed: boolean }[], refDate: Date = new Date(), days = 7): DayCount[] => {
  const out: DayCount[] = []
  for (let i = days - 1; i >= 0; i--) out.push({ date: format(addDays(refDate, -i), 'yyyy-MM-dd'), done: 0, total: 0 })
  const idx = new Map(out.map((d, i) => [d.date, i]))
  tasks.forEach(t => {
    const key = t.date || (t.createdAt ? format(parseISO(t.createdAt), 'yyyy-MM-dd') : undefined)
    const i = key ? idx.get(key) : undefined
    if (i === undefined) return
    out[i].total++
    if (t.completed) out[i].done++
  })
  return out
}
export default { aggregateMoods, moodsForWeek, tasksPerDay }
