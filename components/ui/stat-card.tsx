import { cn } from "@/lib/utils"
import { Card } from "./card"
import { LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  description?: string
  trend?: "up" | "down" | "neutral"
  className?: string
}

export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  trend,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("", className)}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="stat-label">{title}</p>
          <p className="stat-value">{value}</p>
          {description && (
            <p className="text-xs text-gray-500">{description}</p>
          )}
        </div>
        <div
          className={cn(
            "rounded-lg p-3",
            trend === "up" && "bg-green-100",
            trend === "down" && "bg-red-100",
            !trend && "bg-blue-100"
          )}
        >
          <Icon
            className={cn(
              "h-5 w-5",
              trend === "up" && "text-green-600",
              trend === "down" && "text-red-600",
              !trend && "text-blue-600"
            )}
          />
        </div>
      </div>
    </Card>
  )
}
