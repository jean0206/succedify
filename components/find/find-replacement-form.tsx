"use client"

import type React from "react"

import { useEffect, useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Loader2, Search, User, Briefcase, Building2, MapPin, GraduationCap, Award, Gauge, List } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { getSupabaseBrowserClient } from "@/lib/supabase/client"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

type SeniorityFilter = "same" | "higher" | "same_or_higher" | "any"

interface EmployeeOption {
  id: string
  name: string
  role_current?: string | null
  department?: string | null
}

interface ReplacementResult {
  id: string
  name: string
  role_current: string | null
  department: string | null
  seniority_inferred?: string | null
  similarity?: number | null
  final_score?: number | null
}

interface EmployeeDetails {
  id: string
  name: string
  role_current: string
  department: string
  technical_skills: string
  soft_skills: string | null
  experience_years: number | null
  performance_score: number | null
  education: string | null
  experience_laboral: string | null
  certifications: string | null
  location: string | null
  seniority: string | null
  seniority_inferred: string | null
}

export function FindReplacementForm() {
  const [employees, setEmployees] = useState<EmployeeOption[]>([])
  const [loadingEmployees, setLoadingEmployees] = useState(false)

  const [targetEmployeeId, setTargetEmployeeId] = useState<string>("")

  const [weightTechnical, setWeightTechnical] = useState<number>(0.4)
  const [weightSoft, setWeightSoft] = useState<number>(0.2)
  const [weightEducation, setWeightEducation] = useState<number>(0.1)
  const [weightPerformance, setWeightPerformance] = useState<number>(0.2)
  const [weightExperience, setWeightExperience] = useState<number>(0.1)

  const [seniorityFilter, setSeniorityFilter] = useState<SeniorityFilter>("same_or_higher")
  const [matchThreshold, setMatchThreshold] = useState<number>(0.5)
  const [matchCount, setMatchCount] = useState<number>(10)

  const [searching, setSearching] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [results, setResults] = useState<ReplacementResult[] | null>(null)

  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeDetails | null>(null)
  const [loadingSelected, setLoadingSelected] = useState(false)
  const [selectedError, setSelectedError] = useState<string | null>(null)
  const [selectedOpen, setSelectedOpen] = useState(true)

  const [detailOpen, setDetailOpen] = useState(false)
  const [detailEmployeeId, setDetailEmployeeId] = useState<string | null>(null)
  const [detailEmployee, setDetailEmployee] = useState<EmployeeDetails | null>(null)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [detailError, setDetailError] = useState<string | null>(null)

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        setLoadingEmployees(true)
        const response = await fetch("/api/employees")
        if (!response.ok) return
        const data = await response.json()
        const list: EmployeeOption[] = (data.employees || []).map((e: any) => ({
          id: e.id,
          name: e.name,
          role_current: e.role_current ?? null,
          department: e.department ?? null,
        }))
        setEmployees(list)
      } catch (e) {
        // no-op
      } finally {
        setLoadingEmployees(false)
      }
    }
    fetchEmployees()
  }, [])

  useEffect(() => {
    const fetchSelected = async () => {
      setSelectedError(null)
      setSelectedEmployee(null)
      if (!targetEmployeeId) return
      try {
        setLoadingSelected(true)
        const supabase = getSupabaseBrowserClient()
        const { data, error: err } = await supabase
          .from("employees")
          .select("id,name,role_current,department,technical_skills,soft_skills,experience_years,performance_score,education,experience_laboral,certifications,location,seniority,seniority_inferred")
          .eq("id", targetEmployeeId)
          .single()
        if (err) throw err
        setSelectedEmployee(data as EmployeeDetails)
      } catch (e) {
        setSelectedError(e instanceof Error ? e.message : "Could not load the employee")
      } finally {
        setLoadingSelected(false)
      }
    }
    fetchSelected()
  }, [targetEmployeeId])

  const totalWeight = useMemo(
    () => weightTechnical + weightSoft + weightEducation + weightPerformance + weightExperience,
    [weightTechnical, weightSoft, weightEducation, weightPerformance, weightExperience],
  )

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setSearching(true)
    setResults(null)

    try {
     
      const response = await fetch("/api/find-replacement", {
        method: "POST",
        body: JSON.stringify({ targetEmployeeId, weightTechnical, weightSoft, weightEducation, weightPerformance, weightExperience, seniorityFilter, matchThreshold, matchCount }),
      })
      const data = await response.json()

      setResults((data.results as ReplacementResult[]) || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error during the search")
    } finally {
      setSearching(false)
    }
  }

  const openDetailForEmployee = async (employeeId: string) => {
    setDetailError(null)
    setDetailEmployee(null)
    setDetailEmployeeId(employeeId)
    setDetailOpen(true)
    try {
      setLoadingDetail(true)
      const supabase = getSupabaseBrowserClient()
      const { data, error: err } = await supabase
        .from("employees")
        .select("id,name,role_current,department,technical_skills,soft_skills,experience_years,performance_score,education,experience_laboral,certifications,location,seniority,seniority_inferred")
        .eq("id", employeeId)
        .single()
      if (err) throw err
      setDetailEmployee(data as EmployeeDetails)
    } catch (e) {
      setDetailError(e instanceof Error ? e.message : "Could not load the employee")
    } finally {
      setLoadingDetail(false)
    }
  }

  const renderEmployeeDetails = (emp: EmployeeDetails) => {
    const perfPct = Math.max(0, Math.min(1, (emp.performance_score ?? 0) / 10)) * 100
    return (
      <div className="rounded-md border p-4 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="text-base font-semibold flex items-center gap-2"><User className="h-4 w-4" />{emp.name}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-2"><Briefcase className="h-3.5 w-3.5" />{emp.role_current}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-2"><Building2 className="h-3.5 w-3.5" />{emp.department}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-2"><MapPin className="h-3.5 w-3.5" />{emp.location || "N/A"}</div>
            <div className="text-xs text-muted-foreground flex items-center gap-2"><Award className="h-3.5 w-3.5" />Seniority: {emp.seniority || "N/A"} · Inferred: {emp.seniority_inferred || "N/A"}</div>
          </div>
          {/* <div className="text-right min-w-[180px]">
            <div className="text-xs flex items-center justify-end gap-1"><Gauge className="h-3.5 w-3.5" />Performance</div>
            <div className="mt-1 h-2 w-44 rounded-full bg-muted overflow-hidden">
              <div className="h-full bg-primary" style={{ width: `${perfPct}%` }} />
            </div>
            <div className="mt-1 text-[10px] text-muted-foreground">{emp.performance_score ?? 0}/10</div>
          </div> */}
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="space-y-1">
            <div className="text-xs font-medium flex items-center gap-2"><List className="h-3.5 w-3.5" />Technical skills (raw)</div>
            <div className="text-xs whitespace-pre-wrap break-words">{emp.technical_skills || "N/A"}</div>
          </div>
          <div className="space-y-1">
            <div className="text-xs font-medium flex items-center gap-2"><List className="h-3.5 w-3.5" />Soft skills (raw)</div>
            <div className="text-xs whitespace-pre-wrap break-words">{emp.soft_skills || "N/A"}</div>
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <div className="text-xs flex items-center gap-2"><GraduationCap className="h-3.5 w-3.5" /><span className="font-medium">Education:</span> {emp.education || "N/A"}</div>
          <div className="text-xs"><span className="font-medium">Experience (years):</span> {emp.experience_years ?? "N/A"}</div>
          <div className="text-xs md:col-span-2"><span className="font-medium">Work experience:</span> {emp.experience_laboral || "N/A"}</div>
          <div className="text-xs md:col-span-2"><span className="font-medium">Certifications:</span> {emp.certifications || "N/A"}</div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSearch} className="space-y-6">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Base employee</Label>
          <Select
            value={targetEmployeeId}
            onValueChange={(val) => setTargetEmployeeId(val)}
            disabled={loadingEmployees || searching}
          >
            <SelectTrigger className="w-full">
              <SelectValue placeholder={loadingEmployees ? "Loading employees..." : "Select employee"} />
            </SelectTrigger>
            <SelectContent>
              {employees.map((e) => (
                <SelectItem key={e.id} value={e.id}>
                  {e.name} {e.role_current ? `— ${e.role_current}` : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Seniority filter</Label>
          <Select value={seniorityFilter} onValueChange={(v) => setSeniorityFilter(v as SeniorityFilter)} disabled={searching}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select filter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="same">Same</SelectItem>
              <SelectItem value="higher">Higher</SelectItem>
              <SelectItem value="same_or_higher">Same or higher</SelectItem>
              <SelectItem value="any">Any</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {targetEmployeeId && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="text-sm font-medium">Selected employee information</div>
            <Collapsible open={selectedOpen} onOpenChange={setSelectedOpen}>
              <CollapsibleTrigger className="text-xs underline text-primary">
                {selectedOpen ? "Hide" : "Show"}
              </CollapsibleTrigger>
            </Collapsible>
          </div>
          <Collapsible open={selectedOpen} onOpenChange={setSelectedOpen}>
            <CollapsibleContent>
              {loadingSelected ? (
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
              ) : selectedError ? (
                <div className="text-xs text-destructive">{selectedError}</div>
              ) : selectedEmployee ? (
                renderEmployeeDetails(selectedEmployee)
              ) : null}
            </CollapsibleContent>
          </Collapsible>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Technical weight</Label>
            <span className="text-xs text-muted-foreground">{weightTechnical.toFixed(2)}</span>
          </div>
          <Slider value={[weightTechnical]} min={0} max={1} step={0.01} onValueChange={(v) => setWeightTechnical(v[0] ?? 0)} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Soft weight</Label>
            <span className="text-xs text-muted-foreground">{weightSoft.toFixed(2)}</span>
          </div>
          <Slider value={[weightSoft]} min={0} max={1} step={0.01} onValueChange={(v) => setWeightSoft(v[0] ?? 0)} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Education weight</Label>
            <span className="text-xs text-muted-foreground">{weightEducation.toFixed(2)}</span>
          </div>
          <Slider value={[weightEducation]} min={0} max={1} step={0.01} onValueChange={(v) => setWeightEducation(v[0] ?? 0)} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Performance weight</Label>
            <span className="text-xs text-muted-foreground">{weightPerformance.toFixed(2)}</span>
          </div>
          <Slider value={[weightPerformance]} min={0} max={1} step={0.01} onValueChange={(v) => setWeightPerformance(v[0] ?? 0)} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label>Experience weight</Label>
            <span className="text-xs text-muted-foreground">{weightExperience.toFixed(2)}</span>
          </div>
          <Slider value={[weightExperience]} min={0} max={1} step={0.01} onValueChange={(v) => setWeightExperience(v[0] ?? 0)} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <Label>Match threshold (0–1)</Label>
          <Input
            type="number"
            min={0}
            max={1}
            step={0.01}
            value={matchThreshold}
            onChange={(e) => setMatchThreshold(Number(e.target.value))}
            disabled={searching}
          />
        </div>

        <div className="space-y-2">
          <Label>Results limit</Label>
          <Input
            type="number"
            min={1}
            step={1}
            value={matchCount}
            onChange={(e) => setMatchCount(Number(e.target.value))}
            disabled={searching}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Total weight: {totalWeight.toFixed(2)}</span>
        <span>Recommended: sums to 1.0</span>
      </div>

      <Button type="submit" disabled={searching || !targetEmployeeId} className="w-full">
        {searching ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Searching for replacements...
          </>
        ) : (
          <>
            <Search className="mr-2 h-4 w-4" />
            Find replacements
          </>
        )}
      </Button>

      {results && (
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">{results.length} results</div>
          <div className="space-y-3">
            {results.map((r) => {
              const score = Math.max(0, Math.min(1, r.final_score ?? 0))
              return (
                <div key={r.id} className="rounded-md border p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-medium">{r.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {r.role_current || "Role N/A"} · {r.department || "Dept N/A"} · {r.seniority_inferred || "Seniority N/A"}
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="min-w-[160px] text-right">
                    
                        <div className="mt-1 h-2 w-40 rounded-full bg-muted overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${r.similarity * 100}%` }} />
                        </div>
                        {typeof r.similarity === "number" && (
                          <div className="mt-1 text-[10px] text-muted-foreground">Similarity: {(r.similarity * 100).toFixed(0)}%</div>
                        )}
                      </div>
                      <Dialog open={detailOpen && detailEmployeeId === r.id} onOpenChange={(o) => {
                        if (!o) { setDetailOpen(false); setDetailEmployeeId(null) }
                      }}>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="sm" onClick={() => openDetailForEmployee(r.id)}>View details</Button>
                        </DialogTrigger>
                        <DialogContent className="w-full max-w-[calc(100%-2rem)] sm:max-w-5xl max-h-[85vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Compare employees</DialogTitle>
                          </DialogHeader>
                          {loadingDetail && (
                            <div className="flex items-center justify-center py-6">
                              <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                            </div>
                          )}
                          {detailError && (
                            <div className="text-sm text-destructive">{detailError}</div>
                          )}
                          {detailEmployee && selectedEmployee && (
                            <div className="grid gap-4 md:grid-cols-2">
                              <div>
                                <div className="text-sm font-semibold mb-2">Selected</div>
                                {renderEmployeeDetails(selectedEmployee)}
                              </div>
                              <div>
                                <div className="text-sm font-semibold mb-2">Replacement</div>
                                {renderEmployeeDetails(detailEmployee)}
                              </div>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </form>
  )
}
