"use client"

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { BookOpen, CheckSquare, TrendingUp, Award } from "lucide-react"
import { StatCard } from "@/components/ui/stat-card"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { GradeChart } from "@/components/dashboard/grade-chart"
import { TrendChart } from "@/components/dashboard/trend-chart"
import { RecentGrades } from "@/components/dashboard/recent-grades"
import type { DashboardStats } from "@/types"

export default function DashboardPage() {
  const { data: session } = useSession()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const res = await fetch("/api/dashboard")
        const json = await res.json()
        if (json.success) {
          setStats(json.data)
        }
      } catch (e) {
        console.error("Failed to fetch dashboard", e)
      } finally {
        setLoading(false)
      }
    }
    fetchDashboard()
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
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome, {session?.user?.name || "Student"}
        </h1>
        <p className="text-sm text-gray-500">Here is your academic performance overview</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Active Courses"
          value={stats?.totalCourses ?? 0}
          icon={BookOpen}
          description="Current semester enrollment"
        />
        <StatCard
          title="Assignments Graded"
          value={stats?.totalAssignments ?? 0}
          icon={CheckSquare}
          description="Total graded assignments"
        />
        <StatCard
          title="Overall Average"
          value={`${stats?.overallAverage ?? 0}%`}
          icon={TrendingUp}
          trend={stats && stats.overallAverage >= 70 ? "up" : "down"}
          description="Across all courses"
        />
        <StatCard
          title="Current GPA"
          value={(stats?.currentGPA ?? 0).toFixed(2)}
          icon={Award}
          trend={stats && stats.currentGPA >= 3.0 ? "up" : "down"}
          description="Weighted grade point average"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Course Performance</CardTitle>
          </CardHeader>
          <CardContent>
            {stats && stats.gradesByCourse.length > 0 ? (
              <GradeChart data={stats.gradesByCourse} />
            ) : (
              <div className="flex h-72 items-center justify-center text-sm text-gray-500">
                No course data available
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Trend</CardTitle>
          </CardHeader>
          <CardContent>
            {stats && stats.weeklyTrend.some((t) => t.average > 0) ? (
              <TrendChart data={stats.weeklyTrend} />
            ) : (
              <div className="flex h-72 items-center justify-center text-sm text-gray-500">
                No recent grade data
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Grades</CardTitle>
        </CardHeader>
        <CardContent>
          <RecentGrades grades={stats?.recentGrades ?? []} />
        </CardContent>
      </Card>
    </div>
  )
}
