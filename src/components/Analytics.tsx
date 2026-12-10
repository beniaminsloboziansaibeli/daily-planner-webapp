import React from 'react'
import { useTranslation } from 'react-i18next'
import { parseISO } from 'date-fns'
import { Task } from '../types'
import { tasksPerDay } from '../utils/analytics'

const Analytics: React.FC<{ tasks: Task[] }> = ({ tasks }) => {
  const { t, i18n } = useTranslation()
  const tasksDone = tasks.filter(x => x.completed).length
  const total = tasks.length
  const percent = total ? Math.round((tasksDone / total) * 100) : 0
  const days = tasksPerDay(tasks)
  const max = Math.max(1, ...days.map(d => d.total))
  const weekday = (iso: string) => parseISO(iso).toLocaleDateString(i18n.language, { weekday: 'short' })

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{t('analytics')}</h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="card-glass p-4">
          <div className="text-sm text-muted">{t('tasksDoneLabel')}</div>
          <div className="text-2xl font-bold mt-2">{tasksDone}/{total}</div>
        </div>
        <div className="card-glass p-4">
          <div className="text-sm text-muted">{t('completionRate')}</div>
          <div className="text-2xl font-bold mt-2">{percent}%</div>
        </div>
      </div>
      <div className="card-glass p-4">
        <div className="text-sm text-muted">{t('last7Days')}</div>
        <div className="h-40 mt-3 flex items-end gap-2" role="img" aria-label={t('last7Days') as string}>
          {days.map(d => (
            <div key={d.date} className="flex-1 h-full flex flex-col items-center justify-end gap-1" title={`${d.date}: ${d.done}/${d.total}`}>
              <div className="text-xs text-muted">{d.total ? `${d.done}/${d.total}` : ''}</div>
              <div className="w-full rounded-md bg-white/10 relative overflow-hidden" style={{ height: `${(d.total / max) * 100}%`, minHeight: 4 }}>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-cyan-300" style={{ height: d.total ? `${(d.done / d.total) * 100}%` : 0 }} />
              </div>
              <div className="text-xs text-muted">{weekday(d.date)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Analytics
