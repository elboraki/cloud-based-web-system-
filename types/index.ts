export type Role = "student" | "teacher" | "admin"

export interface UserProfile {
  id: string
  email: string
  name: string
  role: Role
  avatar?: string | null
}

export interface CourseSummary {
  id: string
  code: string
  title: string
  credits: number
  instructor: string
  semester: string
  enrollmentCount?: number
  averageGrade: number | null
}

export interface GradeSummary {
  id: string
  score: number
  maxScore: number
  percentage: number
  assignmentTitle: string
  courseTitle: string
  courseCode: string
  feedback?: string | null
  createdAt: string
}

export interface DashboardStats {
  totalCourses: number
  totalAssignments: number
  overallAverage: number
  currentGPA: number
  recentGrades: GradeSummary[]
  gradesByCourse: {
    course: string
    average: number
    count: number
  }[]
  weeklyTrend: {
    date: string
    average: number
  }[]
}

export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}
