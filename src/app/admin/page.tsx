"use client"

import {
  BookOpen,
  Users,
  GraduationCap,
  Activity,
} from "lucide-react"
import { motion } from "framer-motion"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { stats, technikums } from "@/lib/mock-data"

// Aggregate technikums by district for chart
const districtMap = new Map<string, { students: number; activeReaders: number }>()
technikums.forEach((t) => {
  const existing = districtMap.get(t.district) ?? { students: 0, activeReaders: 0 }
  existing.students += t.studentCount
  existing.activeReaders += t.activeReaders
  districtMap.set(t.district, existing)
})
const districtData = Array.from(districtMap.entries())
  .map(([name, data]) => ({
    name: name.length > 10 ? name.slice(0, 10) + "..." : name,
    fullName: name,
    activeReaders: data.activeReaders,
  }))
  .sort((a, b) => b.activeReaders - a.activeReaders)
  .slice(0, 10)

// Top read books
const topBooksData = [
  { name: "Математика", reads: 1567 },
  { name: "Детская психология", reads: 1456 },
  { name: "Python", reads: 1243 },
  { name: "Физика", reads: 1234 },
  { name: "Развивающие игры", reads: 1102 },
  { name: "Электротехника", reads: 1087 },
  { name: "ҚҚ тили ҳәм әдебияты", reads: 1045 },
  { name: "Веб-разработка", reads: 987 },
]

const adminStats = [
  {
    label: "Жәми китаплар",
    value: stats.totalBooks,
    icon: BookOpen,
    color: "bg-[#F0EBE5] text-[#EE7828]",
  },
  {
    label: "Оқыўшылар",
    value: stats.totalStudents.toLocaleString(),
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    label: "Техникумлар",
    value: stats.totalTechnikums,
    icon: GraduationCap,
    color: "bg-purple-100 text-purple-600",
  },
  {
    label: "Актив оқыўшылар",
    value: stats.activeReaders.toLocaleString(),
    icon: Activity,
    color: "bg-[#F0EBE5] text-[#806D61]",
  },
]

export default function AdminPage() {
  return (
    <div className="flex-1 bg-[#FAF8F5]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Басқарыў панели
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              Жалпы статистика ҳәм мониторинг
            </p>
          </motion.div>

          {/* Stats cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {adminStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <Card className="rounded-2xl border-0 shadow-sm">
                  <CardContent className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}
                    >
                      <stat.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">
                        {stat.value}
                      </p>
                      <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Charts row */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* District activity chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <Card className="rounded-2xl border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">
                    Район бойынша активлик
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={districtData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" fontSize={12} />
                        <YAxis
                          dataKey="name"
                          type="category"
                          width={90}
                          fontSize={11}
                          tick={{ fill: "#6b7280" }}
                        />
                        <Tooltip
                          formatter={(value) => [String(value), "Актив оқыўшылар"]}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "none",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        />
                        <Bar
                          dataKey="activeReaders"
                          fill="#EE7828"
                          radius={[0, 6, 6, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Top books chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <Card className="rounded-2xl border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base">
                    Ең көп оқылған китаплар
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={topBooksData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" fontSize={12} />
                        <YAxis
                          dataKey="name"
                          type="category"
                          width={120}
                          fontSize={11}
                          tick={{ fill: "#6b7280" }}
                        />
                        <Tooltip
                          formatter={(value) => [String(value), "Оқылды"]}
                          contentStyle={{
                            borderRadius: "12px",
                            border: "none",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                          }}
                        />
                        <Bar
                          dataKey="reads"
                          fill="#806D61"
                          radius={[0, 6, 6, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Technikums table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-8"
          >
            <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
              <CardHeader>
                <CardTitle className="text-base">
                  Техникумлар
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Аты</TableHead>
                        <TableHead>Район</TableHead>
                        <TableHead className="text-right">Оқыўшылар</TableHead>
                        <TableHead className="text-right">Китаплар</TableHead>
                        <TableHead className="text-right">Актив</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {technikums.slice(0, 15).map((t) => (
                        <TableRow key={t.id}>
                          <TableCell className="font-medium text-sm">
                            {t.name}
                          </TableCell>
                          <TableCell className="text-sm text-gray-500">
                            {t.district}
                          </TableCell>
                          <TableCell className="text-right text-sm">
                            {t.studentCount}
                          </TableCell>
                          <TableCell className="text-right text-sm">
                            {t.bookCount}
                          </TableCell>
                          <TableCell className="text-right text-sm font-medium text-[#EE7828]">
                            {t.activeReaders}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
  )
}
