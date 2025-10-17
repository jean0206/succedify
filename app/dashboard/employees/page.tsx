import { EmployeesTable } from "@/components/employees/employees-table"

export default function EmployeesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Employees</h1>
        <p className="text-muted-foreground mt-2">View and manage your employee database</p>
      </div>

      <EmployeesTable />
    </div>
  )
}
