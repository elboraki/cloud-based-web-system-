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

  const grades = await prisma.grade.findMany({
    where: { userId },
    include: {
      assignment: { select: { title: true, maxScore: true, weight: true } },
      course: { select: { title: true, code: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  })

  const formatted = grades.map((g) => ({
    id: g.id,
    score: g.score,
    maxScore: g.assignment.maxScore,
    percentage: Math.round((g.score / g.assignment.maxScore) * 100),
    assignmentTitle: g.assignment.title,
    courseTitle: g.course.title,
    courseCode: g.course.code,
    weight: g.assignment.weight,
    feedback: g.feedback,
    createdAt: g.createdAt.toISOString(),
  }))

  return NextResponse.json({ success: true, data: formatted })
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions)
  if (!session?.user) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 })
  }

  const body = await request.json()
  const { userId, assignmentId, courseId, score, feedback } = body

  if (!userId || !assignmentId || !courseId || score === undefined) {
    return NextResponse.json(
      { success: false, error: "Missing required fields" },
      { status: 400 }
    )
  }

  const existing = await prisma.grade.findUnique({
    where: { userId_assignmentId: { userId, assignmentId } },
  })

  if (existing) {
    const grade = await prisma.grade.update({
      where: { id: existing.id },
      data: { score, feedback },
    })
    return NextResponse.json({ success: true, data: grade })
  }

  const grade = await prisma.grade.create({
    data: { userId, assignmentId, courseId, score, feedback },
  })

  return NextResponse.json({ success: true, data: grade }, { status: 201 })
}
