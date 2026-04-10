"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen } from "lucide-react"
import { motion } from "framer-motion"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { technikums } from "@/lib/mock-data"

export default function RegisterPage() {
  const router = useRouter()
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [technikumId, setTechnikumId] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!name.trim() || !phone.trim() || !password.trim() || !role || !technikumId) {
      setError("Барлық майданларды толтырың")
      return
    }

    // Mock register
    router.push("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg ring-1 ring-[#E0D6CC]"
      >
        {/* Logo */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#F0EBE5]">
            <BookOpen className="h-7 w-7 text-[#806D61]" />
          </div>
          <h1 className="text-xl font-bold text-gray-900">
            Дизимнен өтиў
          </h1>
          <p className="text-sm text-gray-500">
            Жаңа аккаунт ашыў
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Толық аты-жөни
            </label>
            <Input
              type="text"
              placeholder="Аты-жөниңизди киргизиң"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Телефон
            </label>
            <Input
              type="tel"
              placeholder="+998 XX XXX XX XX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-10"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Пароль
            </label>
            <Input
              type="password"
              placeholder="Пароль ойлап табың"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Роль
            </label>
            <Select value={role} onValueChange={(v) => setRole(v ?? "")}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Ролиңизди таңлаң" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Оқыўшы</SelectItem>
                <SelectItem value="teacher">Оқытыўшы</SelectItem>
                <SelectItem value="librarian">Китапханашы</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Техникум
            </label>
            <Select value={technikumId} onValueChange={(v) => setTechnikumId(v ?? "")}>
              <SelectTrigger className="h-10 w-full">
                <SelectValue placeholder="Техникумыңызды таңлаң" />
              </SelectTrigger>
              <SelectContent>
                {technikums.map((t) => (
                  <SelectItem key={t.id} value={t.id}>
                    {t.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <Button
            type="submit"
            className="h-11 w-full rounded-xl bg-[#EE7828] text-base font-semibold text-white hover:bg-[#d5691f]"
          >
            Дизимнен өтиў
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Аккаунтыңыз бар ма?{" "}
          <Link
            href="/login"
            className="font-medium text-[#EE7828] hover:text-[#d5691f]"
          >
            Кириў
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
