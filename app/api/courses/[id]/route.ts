import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const userId = (session.user as { id: string }).id

  const course = await prisma.course.findUnique({
    where: { id: params.id },
    include: {
      assignments: {
        include: {
          grades: {
            where: { userId },
          },
        },
        orderBy: { createdAt: "desc" },
      },
      _count: { select: { enrollments: true } },
    },
  })

  if (!course) {
    return NextResponse.json({ success: false, error: "Course not found" }, { status: 404 })
  }

  const assignments = course.assignments.map((a) => {
    const grade = a.grades[0] || null
    return {
      id: a.id,
      title: a.title,
      description: a.description,
      maxScore: a.maxScore,
      weight: a.weight,
      dueDate: a.dueDate,
      grade: grade
        ? {
            id: grade.id,
            score: grade.score,
            percentage: Math.round((grade.score / a.maxScore) * 100),
            feedback: grade.feedback,
          }
        : null,
    }
  })

  const gradedAssignments = assignments.filter((a) => a.grade !== null)
  const averageGrade =
    gradedAssignments.length > 0
      ? Math.round(
          gradedAssignments.reduce((sum, a) => sum + (a.grade?.percentage || 0), 0) /
            gradedAssignments.length
        )
      : null

  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: { userId, courseId: params.id },
    },
  })

  return NextResponse.json({
    success: true,
    data: {
      id: course.id,
      code: course.code,
      title: course.title,
      description: course.description,
      credits: course.credits,
      instructor: course.instructor,
      semester: course.semester,
      enrollmentCount: course._count.enrollments,
      averageGrade,
      assignments,
      isEnrolled: !!enrollment,
      enrollmentStatus: enrollment?.status || null,
    },
  })
}

export async function POST(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const userId = (session.user as { id: string }).id
  const body = await request.json()
  const { action } = body

  if (action === "enroll") {
    const existing = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId: params.id } },
    })

    if (existing) {
      if (existing.status === "active") {
        return NextResponse.json(
          { success: false, error: "Already enrolled" },
          { status: 400 }
        )
      }
      const updated = await prisma.enrollment.update({
        where: { id: existing.id },
        data: { status: "active" },
      })
      return NextResponse.json({ success: true, data: updated })
    }

    const enrollment = await prisma.enrollment.create({
      data: { userId, courseId: params.id },
    })

    return NextResponse.json({ success: true, data: enrollment }, { status: 201 })
  }

  return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
}
