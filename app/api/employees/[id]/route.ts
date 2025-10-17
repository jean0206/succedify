import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await getSupabaseServerClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Delete the employee
    const { error } = await supabase.from("employees").delete().eq("id", params.id)

    if (error) {
      console.error("Error deleting employee:", error)
      return NextResponse.json({ error: "Failed to delete employee" }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error in DELETE /api/employees/[id]:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
