"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Upload, Search, Settings, Users, BarChart3 } from "lucide-react"
import { useI18n } from "@/lib/i18n/context"

export function DashboardSidebar() {
  const pathname = usePathname()
  const { t } = useI18n()

  const navigation = [
    { name: t.dashboard.nav.dashboard, href: "/dashboard", icon: Home },
    { name: t.dashboard.nav.upload, href: "/dashboard/upload", icon: Upload },
    { name: t.dashboard.nav.find, href: "/dashboard/find", icon: Search },
    { name: t.dashboard.nav.employees, href: "/dashboard/employees", icon: Users },
    // { name: t.dashboard.nav.analytics, href: "/dashboard/analytics", icon: BarChart3 },
    { name: t.dashboard.nav.settings, href: "/dashboard/settings", icon: Settings },
  ]

  return (
    <div className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow border-r border-border bg-card overflow-y-auto">
        <div className="flex items-center flex-shrink-0 px-6 py-5 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Users className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-sans text-xl font-bold">Succedify</span>
          </div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {item.name}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
