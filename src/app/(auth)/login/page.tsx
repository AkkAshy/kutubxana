"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { BookOpen } from "lucide-react"
import { motion } from "framer-motion"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function LoginPage() {
  const router = useRouter()
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!phone.trim() || !password.trim()) {
      setError("Барлық майданларды толтырың")
      return
    }

    // Mock login
    router.push("/dashboard")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#FAF8F5] px-4">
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
            Кутубханаға кириў
          </h1>
          <p className="text-sm text-gray-500">
            Жеке кабинетиңизге кириң
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Телефон яки email
            </label>
            <Input
              type="text"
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
              placeholder="Паролиңизди киргизиң"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500">{error}</p>
          )}

          <Button
            type="submit"
            className="h-11 w-full rounded-xl bg-[#EE7828] text-base font-semibold text-white hover:bg-[#d5691f]"
          >
            Кириў
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Аккаунтыңыз жоқ па?{" "}
          <Link
            href="/register"
            className="font-medium text-[#EE7828] hover:text-[#d5691f]"
          >
            Дизимнен өтиң
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
