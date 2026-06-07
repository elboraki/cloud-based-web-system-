"use client"

import { useEffect, useState, use } from "react"
import { ArrowLeft, BookOpen, Users, Calendar } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { getGradeColor, getGradeBgColor, formatDate } from "@/lib/utils"
import Link from "next/link"

interface CourseDetail {
  id: string
  code: string
  title: string
  description: string
  credits: number
  instructor: string
  semester: string
  enrollmentCount: number
  averageGrade: number | null
  assignments: {
    id: string
    title: string
    description: string | null
    maxScore: number
    weight: number
    dueDate: string | null
    grade: { id: string; score: number; percentage: number; feedback: string | null } | null
  }[]
}

export default function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [course, setCourse] = useState<CourseDetail | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchCourse() {
      try {
        const res = await fetch(`/api/courses/${id}`)
        const json = await res.json()
        if (json.success) {
          setCourse(json.data)
        }
      } catch (e) {
        console.error("Failed to fetch course", e)
      } finally {
        setLoading(false)
      }
    }
    fetchCourse()
  }, [id])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    )
  }

  if (!course) {
    return (
      <div className="py-12 text-center text-gray-500">
        Course not found.
      </div>
    )
  }

  const gradedCount = course.assignments.filter((a) => a.grade !== null).length
  const overallGrade = course.averageGrade

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/courses"
          className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-blue-600 uppercase tracking-wider">
              {course.code}
            </p>
            <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
            <p className="mt-1 text-sm text-gray-500">{course.semester}</p>
          </div>
          {overallGrade !== null && (
            <div className={`rounded-lg border px-4 py-2 text-center ${getGradeBgColor(overallGrade)}`}>
              <p className={`text-2xl font-bold ${getGradeColor(overallGrade)}`}>
                {overallGrade}%
              </p>
              <p className="text-xs text-gray-500">Overall Grade</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <BookOpen className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-xs text-gray-500">Instructor</p>
              <p className="text-sm font-medium">{course.instructor}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <Users className="h-5 w-5 text-green-600" />
            <div>
              <p className="text-xs text-gray-500">Enrolled</p>
              <p className="text-sm font-medium">{course.enrollmentCount} students</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 py-4">
            <Calendar className="h-5 w-5 text-purple-600" />
            <div>
              <p className="text-xs text-gray-500">Assignments</p>
              <p className="text-sm font-medium">
                {gradedCount}/{course.assignments.length} graded
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Course Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600">{course.description || "No description available."}</p>
          <p className="mt-2 text-sm text-gray-500">
            Credits: {course.credits}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Assignments & Grades</CardTitle>
        </CardHeader>
        <CardContent>
          {course.assignments.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-500">
              No assignments posted yet.
            </p>
          ) : (
            <div className="space-y-3">
              {course.assignments.map((assignment) => (
                <div
                  key={assignment.id}
                  className="rounded-lg border border-gray-100 bg-gray-50/50 p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {assignment.title}
                      </p>
                      {assignment.description && (
                        <p className="mt-0.5 text-xs text-gray-500">
                          {assignment.description}
                        </p>
                      )}
                      <div className="mt-1 flex items-center gap-3 text-xs text-gray-400">
                        <span>Weight: {Math.round(assignment.weight * 100)}%</span>
                        {assignment.dueDate && (
                          <span>Due: {formatDate(assignment.dueDate)}</span>
                        )}
                      </div>
                    </div>
                    <div className="ml-4 text-right">
                      {assignment.grade ? (
                        <>
                          <p
                            className={`text-sm font-semibold ${getGradeColor(assignment.grade.percentage)}`}
                          >
                            {assignment.grade.score}/{assignment.maxScore}
                          </p>
                          <p
                            className={`text-xs ${getGradeColor(assignment.grade.percentage)}`}
                          >
                            {assignment.grade.percentage}%
                          </p>
                        </>
                      ) : (
                        <p className="text-sm text-gray-400">Not graded</p>
                      )}
                    </div>
                  </div>
                  {assignment.grade?.feedback && (
                    <div className="mt-2 rounded-md bg-white px-3 py-2 text-xs text-gray-600 border border-gray-100">
                      {assignment.grade.feedback}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
