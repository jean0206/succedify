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
  
     
      const replacements = await findReplacements(
        user.id,
        "020c5af6-b1c4-4af0-b3fd-b8e08bd127f6",supabase // ID del empleado ausente
      );
  
     console.log(replacements);
  
      return NextResponse.json({ employees: []})
    } catch (error) {
      console.error("Error in GET /api/employees:", error)
      return NextResponse.json({ error: "Internal server error" }, { status: 500 })
    }
  }
  


async function findReplacements(userId:any, employeeId:any,supabase:any) {
    const { data, error } = await supabase.rpc("find_replacements", {
      target_employee_id: employeeId,
      match_threshold: 0.7,
      match_count: 5,
      p_user_id: userId,
    });
  
    if (error) throw error;
    return data;
  }