import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { calculateGPA } from "@/lib/utils"

export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const userId = (session.user as { id: string }).id

  const enrollments = await prisma.enrollment.findMany({
    where: { userId, status: "active" },
    include: {
      course: {
        include: {
          grades: { where: { userId }, select: { score: true } },
        },
      },
    },
  })

  const grades = await prisma.grade.findMany({
    where: { userId },
    include: {
      assignment: { select: { title: true, maxScore: true } },
      course: { select: { title: true, code: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 20,
  })

  const totalCourses = enrollments.length
  const totalAssignments = grades.length

  const allScores = enrollments.flatMap((e) =>
    e.course.grades.map((g) => ({
      score: g.score,
      credits: e.course.credits,
    }))
  )

  const overallAverage =
    allScores.length > 0
      ? Math.round(allScores.reduce((sum, s) => sum + s.score, 0) / allScores.length)
      : 0

  const currentGPA = calculateGPA(allScores)

  const gradesByCourse = enrollments
    .filter((e) => e.course.grades.length > 0)
    .map((e) => ({
      course: e.course.title,
      average: Math.round(
        e.course.grades.reduce((sum, g) => sum + g.score, 0) / e.course.grades.length
      ),
      count: e.course.grades.length,
    }))

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    return d.toISOString().split("T")[0]
  })

  const weeklyTrend = last7Days.map((date) => {
    const dayGrades = grades.filter((g) => g.createdAt.toISOString().split("T")[0] === date)
    const avg =
      dayGrades.length > 0
        ? Math.round(
            dayGrades.reduce(
              (sum, g) => sum + (g.score / g.assignment.maxScore) * 100,
              0
            ) / dayGrades.length
          )
        : 0
    return { date, average: avg }
  })

  const recentGrades = grades.slice(0, 5).map((g) => ({
    id: g.id,
    score: g.score,
    maxScore: g.assignment.maxScore,
    percentage: Math.round((g.score / g.assignment.maxScore) * 100),
    assignmentTitle: g.assignment.title,
    courseTitle: g.course.title,
    courseCode: g.course.code,
    createdAt: g.createdAt.toISOString(),
  }))

  return NextResponse.json({
    success: true,
    data: {
      totalCourses,
      totalAssignments,
      overallAverage,
      currentGPA,
      recentGrades,
      gradesByCourse,
      weeklyTrend,
    },
  })
}
