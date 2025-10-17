import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function GET() {
    try {
      const supabase = await getSupabaseServerClient()
  
      const {
        data: { user },
      } = await supabase.auth.getUser()
  
      if (!user) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
      }
  
     
  
      // Fetch employees for the organization
      const { data: employees, error } = await supabase
        .from("employees")
        .select("*")
        .eq("user_id", user.id)
        .order("name", { ascending: true })
  
      if (error) {
        console.error("Error fetching employees:", error)
        return NextResponse.json({ error: "Failed to fetch employees" }, { status: 500 })
      }
  
      return NextResponse.json({ employees: employees || [] })
    } catch (error) {
      console.error("Error in GET /api/employees:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  }
  