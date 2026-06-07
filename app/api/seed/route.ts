import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"

export async function POST() {
  try {
    const existingUsers = await prisma.user.count()
    if (existingUsers > 0) {
      return NextResponse.json({
        success: true,
        message: "Database already seeded",
        userCount: existingUsers,
      })
    }

    const password = await bcrypt.hash("password123", 10)

    const student = await prisma.user.create({
      data: {
        email: "student@edutrack.com",
        name: "Alex Johnson",
        password,
        role: "student",
      },
    })

    const teacher = await prisma.user.create({
      data: {
        email: "teacher@edutrack.com",
        name: "Dr. Sarah Williams",
        password,
        role: "teacher",
      },
    })

    const courses = await Promise.all([
      prisma.course.create({
        data: {
          code: "CS401",
          title: "Data Structures & Algorithms",
          description:
            "Advanced study of data structures including trees, graphs, hash tables, and algorithm analysis.",
          credits: 4,
          instructor: "Dr. Sarah Williams",
          semester: "Fall 2025",
        },
      }),
      prisma.course.create({
        data: {
          code: "CS402",
          title: "Cloud Computing Architecture",
          description:
            "Design and deployment of scalable cloud-native applications using modern cloud platforms.",
          credits: 3,
          instructor: "Dr. Michael Chen",
          semester: "Fall 2025",
        },
      }),
      prisma.course.create({
        data: {
          code: "MATH301",
          title: "Linear Algebra",
          description:
            "Vector spaces, linear transformations, eigenvalues, and applications in computing.",
          credits: 3,
          instructor: "Prof. Emily Davis",
          semester: "Fall 2025",
        },
      }),
      prisma.course.create({
        data: {
          code: "ENG101",
          title: "Technical Writing",
          description:
            "Principles of effective technical communication, documentation, and report writing.",
          credits: 2,
          instructor: "Dr. James Wilson",
          semester: "Fall 2025",
        },
      }),
      prisma.course.create({
        data: {
          code: "DS201",
          title: "Introduction to Data Science",
          description:
            "Foundational concepts in data science including statistics, visualization, and machine learning.",
          credits: 3,
          instructor: "Dr. Sarah Williams",
          semester: "Fall 2025",
        },
      }),
    ])

    await Promise.all(
      courses.map((course) =>
        prisma.enrollment.create({
          data: { userId: student.id, courseId: course.id, status: "active" },
        })
      )
    )

    const assignments = await Promise.all([
      prisma.assignment.create({
        data: {
          courseId: courses[0].id,
          title: "Binary Search Tree Implementation",
          description: "Implement a balanced BST with insertion, deletion, and traversal.",
          maxScore: 100,
          weight: 0.25,
          dueDate: new Date("2025-10-15"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[0].id,
          title: "Graph Algorithms Project",
          description: "Implement Dijkstra and A* pathfinding algorithms.",
          maxScore: 100,
          weight: 0.3,
          dueDate: new Date("2025-11-20"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[0].id,
          title: "Hash Table Performance Analysis",
          description: "Analyze collision resolution strategies with empirical testing.",
          maxScore: 50,
          weight: 0.15,
          dueDate: new Date("2025-09-30"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[1].id,
          title: "Docker Containerization Lab",
          description: "Containerize a multi-service web application using Docker Compose.",
          maxScore: 100,
          weight: 0.2,
          dueDate: new Date("2025-10-10"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[1].id,
          title: "AWS Cloud Deployment",
          description: "Deploy a web application using AWS EC2, S3, and RDS services.",
          maxScore: 100,
          weight: 0.3,
          dueDate: new Date("2025-11-15"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[1].id,
          title: "Serverless Functions Project",
          description: "Build and deploy serverless functions using AWS Lambda.",
          maxScore: 50,
          weight: 0.15,
          dueDate: new Date("2025-12-01"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[2].id,
          title: "Matrix Operations Lab",
          description: "Implement matrix multiplication, inversion, and decomposition.",
          maxScore: 100,
          weight: 0.2,
          dueDate: new Date("2025-10-05"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[2].id,
          title: "Eigenvalue Project",
          description: "Compute eigenvalues and eigenvectors for real-world datasets.",
          maxScore: 100,
          weight: 0.25,
          dueDate: new Date("2025-11-10"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[3].id,
          title: "Research Paper Analysis",
          description: "Analyze and critique a technical research paper in your field.",
          maxScore: 100,
          weight: 0.3,
          dueDate: new Date("2025-10-20"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[3].id,
          title: "Technical Documentation Portfolio",
          description: "Create comprehensive documentation for a software project.",
          maxScore: 100,
          weight: 0.4,
          dueDate: new Date("2025-11-25"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[4].id,
          title: "Exploratory Data Analysis",
          description: "Perform EDA on a real dataset with visualizations and insights.",
          maxScore: 100,
          weight: 0.25,
          dueDate: new Date("2025-10-12"),
        },
      }),
      prisma.assignment.create({
        data: {
          courseId: courses[4].id,
          title: "Machine Learning Pipeline",
          description: "Build an end-to-end ML pipeline with preprocessing and model evaluation.",
          maxScore: 100,
          weight: 0.3,
          dueDate: new Date("2025-11-18"),
        },
      }),
    ])

    const gradesData = [
      { assignmentId: assignments[0].id, score: 88, feedback: "Good implementation, clean code." },
      { assignmentId: assignments[1].id, score: 92, feedback: "Excellent pathfinding visualization." },
      { assignmentId: assignments[2].id, score: 78, feedback: "Good analysis but missing collision graphs." },
      { assignmentId: assignments[3].id, score: 95, feedback: "Excellent Docker configuration." },
      { assignmentId: assignments[4].id, score: 85, feedback: "Good deployment, well documented." },
      { assignmentId: assignments[5].id, score: 76, feedback: "Functions work, need more error handling." },
      { assignmentId: assignments[6].id, score: 92, feedback: "Clean matrix operations implementation." },
      { assignmentId: assignments[7].id, score: 80, feedback: "Good analysis, could expand on applications." },
      { assignmentId: assignments[8].id, score: 88, feedback: "Well-written analysis with good insights." },
      { assignmentId: assignments[9].id, score: 90, feedback: "Comprehensive documentation portfolio." },
      { assignmentId: assignments[10].id, score: 82, feedback: "Solid EDA with clear visualizations." },
      { assignmentId: assignments[11].id, score: 78, feedback: "Pipeline works, consider adding feature engineering." },
    ]

    await Promise.all(
      gradesData.map((g) =>
        prisma.grade.create({
          data: {
            userId: student.id,
            assignmentId: g.assignmentId,
            courseId: courses.find((c) =>
              assignments.find((a) => a.id === g.assignmentId)?.courseId === c.id
            )?.id || courses[0].id,
            score: g.score,
            feedback: g.feedback,
          },
        })
      )
    )

    return NextResponse.json({
      success: true,
      message: "Database seeded successfully",
      data: {
        users: 2,
        courses: courses.length,
        assignments: assignments.length,
        grades: gradesData.length,
      },
    })
  } catch (error) {
    console.error("Seed error:", error)
    return NextResponse.json(
      { success: false, error: "Failed to seed database" },
      { status: 500 }
    )
  }
}
