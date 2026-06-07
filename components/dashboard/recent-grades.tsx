import { getGradeColor } from "@/lib/utils"
import type { GradeSummary } from "@/types"

interface RecentGradesProps {
  grades: GradeSummary[]
}

export function RecentGrades({ grades }: RecentGradesProps) {
  if (grades.length === 0) {
    return (
      <div className="py-8 text-center text-sm text-gray-500">
        No grades recorded yet.
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {grades.map((grade) => (
        <div
          key={grade.id}
          className="flex items-center justify-between rounded-lg border border-gray-100 bg-gray-50/50 p-3"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900">
              {grade.assignmentTitle}
            </p>
            <p className="text-xs text-gray-500">
              {grade.courseCode} — {grade.courseTitle}
            </p>
          </div>
          <div className="ml-4 text-right">
            <p className={`text-sm font-semibold ${getGradeColor(grade.percentage)}`}>
              {grade.score}/{grade.maxScore}
            </p>
            <p className={`text-xs ${getGradeColor(grade.percentage)}`}>
              {grade.percentage}%
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
