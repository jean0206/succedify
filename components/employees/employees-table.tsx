"use client"

import { useState, useEffect } from "react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Search, MoreHorizontal, Eye, Edit, Trash2, Users, ChevronLeft, ChevronRight, Plus } from "lucide-react"

interface Employee {
  id: string
  name: string
  role_current: string
  department: string
  technical_skills: string
  soft_skills: string | null
  experience_years: number
  performance_score: number
  education: string | null
  experience: string | null
  certifications: string | null
  location: string | null
  seniority: string | null
  experience_laboral: string | null
}

export function EmployeesTable() {
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [departmentFilter, setDepartmentFilter] = useState<string>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  // Dialog state
  const [dialogOpen, setDialogOpen] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  // Form fields
  const [formId, setFormId] = useState<string | null>(null)
  const [formName, setFormName] = useState("")
  const [formRole, setFormRole] = useState("")
  const [formDepartment, setFormDepartment] = useState("")
  const [formTech, setFormTech] = useState("")
  const [formSoft, setFormSoft] = useState<string | null>("")
  const [formExpYears, setFormExpYears] = useState<string>("")
  const [formPerf, setFormPerf] = useState<string>("")
  const [formEducation, setFormEducation] = useState<string | null>("")
  const [formExperienceLaboral, setFormExperienceLaboral] = useState<string | null>("")
  const [formCerts, setFormCerts] = useState<string | null>("")
  const [formLocation, setFormLocation] = useState<string | null>("")
  const [formSeniority, setFormSeniority] = useState<string | null>("")

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    try {
      setLoading(true)
      const response = await fetch("/api/employees")
      if (response.ok) {
        const data = await response.json()
        setEmployees(data.employees || [])
      }
    } catch (error) {
      console.error("Error fetching employees:", error)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setFormId(null)
    setFormName("")
    setFormRole("")
    setFormDepartment("")
    setFormTech("")
    setFormSoft("")
    setFormExpYears("")
    setFormPerf("")
    setFormEducation("")
    setFormExperienceLaboral("")
    setFormCerts("")
    setFormLocation("")
    setFormSeniority("")
    setFormError(null)
  }

  const openCreate = () => {
    setIsEditing(false)
    resetForm()
    setDialogOpen(true)
  }

  const openEdit = (emp: Employee) => {
    setIsEditing(true)
    setFormId(emp.id)
    setFormName(emp.name)
    setFormRole(emp.role_current)
    setFormDepartment(emp.department)
    setFormTech(emp.technical_skills)
    setFormSoft(emp.soft_skills ?? "")
    setFormExpYears(String(emp.experience_years ?? ""))
    setFormPerf(String(emp.performance_score ?? ""))
    setFormEducation(emp.education ?? "")
    setFormExperienceLaboral(emp.experience_laboral ?? "")
    setFormCerts(emp.certifications ?? "")
    setFormLocation(emp.location ?? "")
    setFormSeniority(emp.seniority ?? "")
    setFormError(null)
    setDialogOpen(true)
  }

  const handleSave = async () => {
    try {
      setFormError(null)
      setSaving(true)

      // Validate required
      if (!formName.trim() || !formRole.trim() || !formDepartment.trim() || !formTech.trim()) {
        setFormError("Name, Role, Department y Technical skills son requeridos")
        return
      }

      const payload: any = {
        name: formName.trim(),
        role_current: formRole.trim(),
        department: formDepartment.trim(),
        technical_skills: formTech.trim(),
        soft_skills: formSoft?.toString() || null,
        experience_years: formExpYears ? Number(formExpYears) : null,
        performance_score: formPerf ? Number(formPerf) : null,
        education: formEducation?.toString() || null,
        experience_laboral: formExperienceLaboral?.toString() || null,
        certifications: formCerts?.toString() || null,
        location: formLocation?.toString() || null,
        seniority: formSeniority?.toString() || null,
      }

      if (isEditing && formId) {
        const res = await fetch("/api/employees/manage", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ employee: { id: formId, ...payload } }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to update employee")
        }
      } else {
        const res = await fetch("/api/employees/manage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ employee: payload }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to create employee")
        }
      }

      setDialogOpen(false)
      await fetchEmployees()
    } catch (e) {
      setFormError(e instanceof Error ? e.message : "Save failed")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this employee?")) {
      try {
        const res = await fetch("/api/employees/manage", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id }),
        })
        if (!res.ok) {
          const err = await res.json().catch(() => ({}))
          throw new Error(err.error || "Failed to delete employee")
        }
        await fetchEmployees()
      } catch (error) {
        console.error("Error deleting employee:", error)
      }
    }
  }

  // Filter employees based on search and department
  const filteredEmployees = employees.filter((employee) => {
    const matchesSearch =
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.role_current.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.technical_skills.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter

    return matchesSearch && matchesDepartment
  })

  // Get unique departments for filter
  const departments = Array.from(new Set(employees.map((e) => e.department)))

  // Pagination
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentEmployees = filteredEmployees.slice(startIndex, endIndex)

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Database</CardTitle>
          <CardDescription>Loading employees...</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (employees.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Employee Database</CardTitle>
          <CardDescription>All uploaded employees will appear here</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
              <Users className="h-8 w-8 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">No employees uploaded yet</p>
            <p className="text-xs text-muted-foreground mt-1">Upload your employee data to get started</p>
            <Button className="mt-4" onClick={openCreate}>
              <Plus className="h-4 w-4 mr-2" /> Add employee
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Employee Database</CardTitle>
            <CardDescription>
              {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? "s" : ""} found
            </CardDescription>
          </div>
          <Button onClick={openCreate}>
            <Plus className="h-4 w-4 mr-2" /> Add employee
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name, role, department, or skills..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                className="pl-9"
              />
            </div>
            <Select
              value={departmentFilter}
              onValueChange={(value) => {
                setDepartmentFilter(value)
                setCurrentPage(1)
              }}
            >
              <SelectTrigger className="w-full sm:w-[200px]">
                <SelectValue placeholder="Filter by department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept} value={dept}>
                    {dept}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Table */}
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Technical Skills</TableHead>
                  <TableHead>Experience</TableHead>
                  <TableHead>Performance</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentEmployees.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                      No employees found matching your search criteria
                    </TableCell>
                  </TableRow>
                ) : (
                  currentEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.name}</TableCell>
                      <TableCell>{employee.role_current}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{employee.department}</Badge>
                      </TableCell>
                      <TableCell className="max-w-[280px]">
                        <div className="text-xs text-foreground whitespace-pre-wrap break-words line-clamp-2">
                          {employee.technical_skills || "(none)"}
                        </div>
                      </TableCell>
                      <TableCell>{employee.experience_years} years</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                        
                          <span className="text-sm text-muted-foreground">{employee.performance_score}</span>
                        </div>
                      </TableCell>
                      <TableCell>{employee.location || "N/A"}</TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                              <span className="sr-only">Open menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => openEdit(employee)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(employee.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                Showing {startIndex + 1} to {Math.min(endIndex, filteredEmployees.length)} of {filteredEmployees.length}{" "}
                employees
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </Button>
                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Button
                      key={page}
                      variant={currentPage === page ? "default" : "outline"}
                      size="sm"
                      onClick={() => setCurrentPage(page)}
                      className="w-8 h-8 p-0"
                    >
                      {page}
                    </Button>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </CardContent>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isEditing ? "Edit employee" : "Add employee"}</DialogTitle>
          </DialogHeader>

          {formError && (
            <Alert variant="destructive" className="mb-2">
              <AlertDescription>{formError}</AlertDescription>
            </Alert>
          )}

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <Label>Name *</Label>
              <Input value={formName} onChange={(e) => setFormName(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Role *</Label>
              <Input value={formRole} onChange={(e) => setFormRole(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Department *</Label>
              <Input value={formDepartment} onChange={(e) => setFormDepartment(e.target.value)} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label>Technical skills *</Label>
              <Textarea value={formTech} onChange={(e) => setFormTech(e.target.value)} rows={3} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label>Soft skills</Label>
              <Textarea value={formSoft ?? ""} onChange={(e) => setFormSoft(e.target.value)} rows={3} />
            </div>
            <div className="space-y-1">
              <Label>Experience years</Label>
              <Input type="number" step="0.1" value={formExpYears} onChange={(e) => setFormExpYears(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Performance </Label>
              <Input type="number" step="0.1" value={formPerf} onChange={(e) => setFormPerf(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Education</Label>
              <Input value={formEducation ?? ""} onChange={(e) => setFormEducation(e.target.value)} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label>Experience laboral</Label>
              <Textarea value={formExperienceLaboral ?? ""} onChange={(e) => setFormExperienceLaboral(e.target.value)} rows={3} />
            </div>
            <div className="space-y-1 md:col-span-2">
              <Label>Certifications</Label>
              <Textarea value={formCerts ?? ""} onChange={(e) => setFormCerts(e.target.value)} rows={2} />
            </div>
            <div className="space-y-1">
              <Label>Location</Label>
              <Input value={formLocation ?? ""} onChange={(e) => setFormLocation(e.target.value)} />
            </div>
            <div className="space-y-1">
              <Label>Seniority (declared)</Label>
              <Input value={formSeniority ?? ""} onChange={(e) => setFormSeniority(e.target.value)} />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setDialogOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={handleSave} disabled={saving}>
              {saving ? "Saving..." : isEditing ? "Save changes" : "Create"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
