import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculatePercentage(score: number, maxScore: number): number {
  if (maxScore === 0) return 0
  return Math.round((score / maxScore) * 100)
}

export function calculateGPA(grades: { score: number; credits: number }[]): number {
  if (grades.length === 0) return 0

  const gradePoints = grades.map((g) => {
    const percentage = calculatePercentage(g.score, 100)
    if (percentage >= 90) return 4.0
    if (percentage >= 80) return 3.0
    if (percentage >= 70) return 2.0
    if (percentage >= 60) return 1.0
    return 0.0
  })

  const totalCredits = grades.reduce((sum, g) => sum + g.credits, 0)
  const totalPoints = grades.reduce((sum, g, i) => sum + gradePoints[i] * g.credits, 0)

  return totalCredits > 0 ? Math.round((totalPoints / totalCredits) * 100) / 100 : 0
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function getGradeColor(percentage: number): string {
  if (percentage >= 90) return "text-green-600"
  if (percentage >= 80) return "text-blue-600"
  if (percentage >= 70) return "text-yellow-600"
  if (percentage >= 60) return "text-orange-600"
  return "text-red-600"
}

export function getGradeBgColor(percentage: number): string {
  if (percentage >= 90) return "bg-green-100 border-green-200"
  if (percentage >= 80) return "bg-blue-100 border-blue-200"
  if (percentage >= 70) return "bg-yellow-100 border-yellow-200"
  if (percentage >= 60) return "bg-orange-100 border-orange-200"
  return "bg-red-100 border-red-200"
}
