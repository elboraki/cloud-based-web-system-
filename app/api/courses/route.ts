import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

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
          _count: { select: { enrollments: true } },
          grades: {
            where: { userId },
            select: { score: true },
          },
        },
      },
    },
  })

  const courses = enrollments.map((e) => {
    const grades = e.course.grades
    const average =
      grades.length > 0
        ? Math.round(grades.reduce((sum, g) => sum + g.score, 0) / grades.length)
        : null

    return {
      id: e.course.id,
      code: e.course.code,
      title: e.course.title,
      credits: e.course.credits,
      instructor: e.course.instructor,
      semester: e.course.semester,
      description: e.course.description,
      enrollmentCount: e.course._count.enrollments,
      averageGrade: average,
      enrollmentId: e.id,
      status: e.status,
    }
  })

  return NextResponse.json({ success: true, data: courses })
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { code, title, description, credits, instructor, semester } = body

  if (!code || !title || !instructor || !semester) {
    return NextResponse.json(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    )
  }

  const course = await prisma.course.create({
    data: { code, title, description, credits: credits || 3, instructor, semester },
  })

  return NextResponse.json({ success: true, data: course }, { status: 201 })
}
