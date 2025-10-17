"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, Search, Users, TrendingUp, ArrowRight, PieChart as PieIcon, BarChart as BarIcon } from "lucide-react"
import Link from "next/link"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { ChartContainer, ChartLegend, ChartLegendContent } from "@/components/ui/chart"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip as ReTooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts"

interface DeptDatum { name: string; value: number }
interface SeniorityDatum { name: string; value: number }

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [totalEmployees, setTotalEmployees] = useState(0)
  const [deptData, setDeptData] = useState<DeptDatum[]>([])
  const [seniorityData, setSeniorityData] = useState<SeniorityDatum[]>([])
  const [avgPerformance, setAvgPerformance] = useState<number | null>(null)
  const [avgExperience, setAvgExperience] = useState<number | null>(null)
  const [embeddingCoverage, setEmbeddingCoverage] = useState<number | null>(null)

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true)
        setError(null)
        const supabase = getSupabaseBrowserClient()
        const { data: userData } = await supabase.auth.getUser()
        const userId = userData.user?.id

        // Total employees
        const totalRes = await supabase
          .from("employees")
          .select("id", { count: "exact", head: true })
          .eq("user_id", userId)
        const totalCount = totalRes.count || 0
        setTotalEmployees(totalCount)

        // Department distribution
        const deptRes = await supabase
          .from("employees")
          .select("department")
          .eq("user_id", userId)
        const deptCounts = new Map<string, number>()
        ;(deptRes.data || []).forEach((r: any) => {
          const key = r.department || "N/D"
          deptCounts.set(key, (deptCounts.get(key) || 0) + 1)
        })
        setDeptData(Array.from(deptCounts.entries()).map(([name, value]) => ({ name, value })))

        // Seniority distribution
        const senRes = await supabase
          .from("employees")
          .select("seniority,seniority_inferred")
          .eq("user_id", userId)
        const senCounts = new Map<string, number>()
        ;(senRes.data || []).forEach((r: any) => {
          const key = r.seniority || r.seniority_inferred || "N/D"
          senCounts.set(key, (senCounts.get(key) || 0) + 1)
        })
        setSeniorityData(Array.from(senCounts.entries()).map(([name, value]) => ({ name, value })))

        // Averages: performance and experience
        const avgRes = await supabase
          .from("employees")
          .select("performance_score,experience_years")
          .eq("user_id", userId)
        const perfVals: number[] = (avgRes.data || [])
          .map((r: any) => (typeof r.performance_score === "number" ? r.performance_score : null))
          .filter((v: number | null): v is number => v !== null)
        const expVals: number[] = (avgRes.data || [])
          .map((r: any) => (typeof r.experience_years === "number" ? r.experience_years : null))
          .filter((v: number | null): v is number => v !== null)
        const perfAvg = perfVals.length ? perfVals.reduce((a: number, b: number) => a + b, 0) / perfVals.length : null
        const expAvg = expVals.length ? expVals.reduce((a: number, b: number) => a + b, 0) / expVals.length : null
        setAvgPerformance(perfAvg)
        setAvgExperience(expAvg)

        // Embedding coverage
        const embTotal = totalCount
        const embRes = await supabase
          .from("employees")
          .select("id", { count: "exact", head: true })
          .eq("user_id", userId)
          .not("embedding", "is", null)
        const embWith = embRes.count || 0
        setEmbeddingCoverage(embTotal > 0 ? (embWith / embTotal) : null)
      } catch (e) {
        setError(e instanceof Error ? e.message : "Error loading snapshot")
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const deptChartColors = useMemo(() => ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#06B6D4", "#8B5CF6", "#22C55E"], [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">Snapshot del equipo actual</p>
      </div>

      {/* Snapshot */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "--" : totalEmployees}</div>
            {error ? <p className="text-xs text-destructive">{error}</p> : <p className="text-xs text-muted-foreground">Loaded employees</p>}
          </CardContent>
        </Card>

       

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Experience</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{loading ? "--" : (avgExperience !== null ? avgExperience.toFixed(1) : "N/D")}</div>
            <p className="text-xs text-muted-foreground">Years</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Coverage</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {loading ? "--" : (embeddingCoverage !== null ? `${Math.round(embeddingCoverage * 100)}%` : "N/D")}
            </div>
            <p className="text-xs text-muted-foreground">Profiles with embedding</p>
          </CardContent>
        </Card>
      </div>

      {/* Distributions */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>By Department</CardTitle>
                <CardDescription>Current distribution</CardDescription>
              </div>
              <BarIcon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <ChartContainer id="dept-chart" config={{}} className="aspect-[2/1] min-w-[520px]">
                <BarChart
                  data={deptData}
                  margin={{ top: 8, right: 18, left: 18, bottom: 32 }}
                  width={Math.max(520, deptData?.length * 60)} // ancho flexible si hay muchas
                  height={230}
                >
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12, angle: -22, textAnchor: "end" }}
                    interval={0}
                    height={56}
                  />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <ReTooltip />
                  <Bar dataKey="value" fill="#6366F1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>By Seniority</CardTitle>
                <CardDescription>Declared or inferred</CardDescription>
              </div>
              <PieIcon className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent>
            <ChartContainer id="seniority-chart" config={{}} className="aspect-[2/1]">
              <PieChart>
                <Pie data={seniorityData} dataKey="value" nameKey="name" outerRadius={80} innerRadius={40}>
                  {seniorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={deptChartColors[index % deptChartColors.length]} />
                  ))}
                </Pie>
                <ReTooltip />
              </PieChart>
            </ChartContainer>
            <ChartLegend>
              <ChartLegendContent className="justify-center" />
            </ChartLegend>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started (unchanged) */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900 mb-4">
              <Upload className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <CardTitle>Upload Employee Data</CardTitle>
            <CardDescription>
              Start by uploading your employee database in CSV or Excel format. Our AI will analyze the data and prepare
              it for matching.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/dashboard/upload">
                Upload Data <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-100 dark:bg-cyan-900 mb-4">
              <Search className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
            </div>
            <CardTitle>Find Replacement</CardTitle>
            <CardDescription>
              Once you've uploaded data, use our AI-powered search to find the best internal candidates for any
              position.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" asChild>
              <Link href="/dashboard/find">
                Find Replacement
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

   
    </div>
  )
}
