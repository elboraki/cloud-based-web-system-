"use client"

import { useEffect, useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { GradeChart } from "@/components/dashboard/grade-chart"
import { TrendChart } from "@/components/dashboard/trend-chart"
import type { DashboardStats } from "@/types"

export default function AnalyticsPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/dashboard")
        const json = await res.json()
        if (json.success) setStats(json.data)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-sm text-gray-500">Detailed performance insights</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Average Grade by Course</CardTitle>
          </CardHeader>
          <CardContent>
            {stats && stats.gradesByCourse.length > 0 ? (
              <GradeChart data={stats.gradesByCourse} />
            ) : (
              <div className="flex h-72 items-center justify-center text-sm text-gray-500">
                No data available
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Trend (7 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            {stats && stats.weeklyTrend.some((t) => t.average > 0) ? (
              <TrendChart data={stats.weeklyTrend} />
            ) : (
              <div className="flex h-72 items-center justify-center text-sm text-gray-500">
                No recent data
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Grade Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          {stats && stats.gradesByCourse.length > 0 ? (
            <div className="space-y-4">
              {stats.gradesByCourse.map((item) => (
                <div key={item.course} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-gray-700">{item.course}</span>
                    <span className="text-gray-500">
                      {item.average}% ({item.count} grades)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-gray-100">
                    <div
                      className="h-2 rounded-full bg-blue-600 transition-all"
                      style={{ width: `${item.average}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-gray-500">
              No data available
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
