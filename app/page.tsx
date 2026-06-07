import Link from "next/link"
import { GraduationCap, TrendingUp, Shield, Cloud, ArrowRight } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <header className="border-b border-gray-200/80 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">EduTrack</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/register"
              className="btn-primary text-sm"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pt-20 pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Track Your Academic
            <span className="text-blue-600"> Performance</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            A modern cloud-based platform for students to monitor grades, analyze trends,
            and achieve academic excellence. Powered by real-time analytics and secure
            cloud infrastructure.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Link href="/register" className="btn-primary text-base px-6 py-3">
              Start Free Trial
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <Link href="/login" className="btn-secondary text-base px-6 py-3">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="card text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold">Performance Analytics</h3>
            <p className="mt-2 text-sm text-gray-600">
              Real-time grade tracking with interactive charts and trend analysis to
              monitor your academic progress.
            </p>
          </div>
          <div className="card text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
              <Cloud className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold">Cloud-Native Platform</h3>
            <p className="mt-2 text-sm text-gray-600">
              Deployed on scalable cloud infrastructure with CI/CD, containerization,
              and high availability.
            </p>
          </div>
          <div className="card text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100">
              <Shield className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold">Secure & Private</h3>
            <p className="mt-2 text-sm text-gray-600">
              Enterprise-grade authentication, encrypted data storage, and role-based
              access control.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-gray-500">
          <p>EduTrack — Cloud-Based Student Performance Analytics Platform</p>
          <p className="mt-1">Cloud-Based Web System Design Project</p>
        </div>
      </footer>
    </div>
  )
}
