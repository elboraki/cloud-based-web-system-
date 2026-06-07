"use client"

import { useEffect, useState } from "react"
import { BookOpen, Users, BarChart3, ArrowRight } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { getGradeColor } from "@/lib/utils"
import Link from "next/link"
import type { CourseSummary } from "@/types"

export default function CoursesPage() {
  const [courses, setCourses] = useState<CourseSummary[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCourses() {
      try {
        const res = await fetch("/api/courses")
        const json = await res.json()
        if (json.success) {
          setCourses(json.data)
        }
      } catch (e) {
        console.error("Failed to fetch courses", e)
      } finally {
        setLoading(false)
      }
    }
    fetchCourses()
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
        <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
        <p className="text-sm text-gray-500">
          {courses.length} active course{courses.length !== 1 ? "s" : ""} this semester
        </p>
      </div>

      {courses.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="mx-auto mb-3 h-8 w-8 text-gray-400" />
            <p className="text-gray-500">No courses enrolled yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {courses.map((course) => (
            <Link key={course.id} href={`/courses/${course.id}`}>
              <Card className="transition-shadow hover:shadow-md cursor-pointer group h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                        {course.code}
                      </p>
                      <CardTitle className="mt-1">{course.title}</CardTitle>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600 transition-colors mt-1" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {course.instructor}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {course.enrollmentCount ?? 0} enrolled
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {course.credits} credits
                      </span>
                      {course.averageGrade !== null && (
                        <span
                          className={`flex items-center gap-1 font-medium ${getGradeColor(course.averageGrade!)}`}
                        >
                          <BarChart3 className="h-3.5 w-3.5" />
                          {course.averageGrade}%
                        </span>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
