import { tasksPerDay } from '../src/utils/analytics'
import { describe, it, expect } from 'vitest'

describe('tasksPerDay', () => {
  it('counts done and total tasks per day over the last 7 days', () => {
    const ref = new Date(2026, 11, 10)
    const res = tasksPerDay([
      { date: '2026-12-10', completed: true },
      { date: '2026-12-10', completed: false },
      { date: '2026-12-04', completed: true },
      { date: '2026-12-03', completed: true }, // outside the window
      { createdAt: '2026-12-09T08:00:00', completed: true },
    ], ref)
    expect(res).toHaveLength(7)
    expect(res[0]).toEqual({ date: '2026-12-04', done: 1, total: 1 })
    expect(res[5]).toEqual({ date: '2026-12-09', done: 1, total: 1 })
    expect(res[6]).toEqual({ date: '2026-12-10', done: 1, total: 2 })
  })
})
