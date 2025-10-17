import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend"; // Please import Resend in your project setup if needed.
import { getSupabaseServerClient } from "@/lib/supabase/server";
const resend = new Resend(process.env.NEXT_RESEND_API_KEY);

function waitlistWelcomeHtml({ email }: { email: string }) {
  return `
    <div style="background:#f9fafb; padding:40px 0; font-family: 'Inter', Arial, sans-serif;">
      <div style="max-width:480px; margin:0 auto; background:#fff; border-radius:16px; border:1px solid #e5e7eb; box-shadow:0 6px 32px rgba(0,0,0,0.10)">
        <div style="background:linear-gradient(90deg,#2563eb 0%,#06b6d4 100%); border-radius:16px 16px 0 0; color:white; text-align:center; padding:32px 24px 24px 24px;">
          <h1 style="font-size:26px; font-weight:800;letter-spacing:-1px;margin:0;">Welcome to the Succedify Waitlist!</h1>
        </div>
        <div style="padding:32px 28px 24px 28px;">
          <p style="font-size:17px;color:#334155; font-weight:500; margin:0 0 16px;">Hi there,</p>
          <p style="font-size:16px; color:#475569; margin-bottom:24px;">
            Thank you for joining the Succedify waitlist! 🚀<br>
            We're excited to have you as an early supporter.<br>
            <br>
            We’ll keep you updated with exclusive news and early access opportunities, so you’ll be among the first to experience smarter, faster internal hiring.
          </p>
          <div style="margin:32px 0;">
            <a href="https://succedify.com" style="display:inline-block;background:#2563eb; color:#fff; font-weight:bold; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:16px;box-shadow:0 2px 8px rgba(37,99,235,0.12); letter-spacing:0.01em;">
              Learn More
            </a>
          </div>
          <div style="font-size:15px; color:#64748b; margin-top:24px;">
            <strong>Email registered:</strong><br>
            <span style="color:#0ea5e9;">${email}</span>
          </div>
        </div>
        <div style="padding:20px 0 24px 0; text-align:center; color:#94a3b8;font-size:13px;">
          Succedify &mdash; AI-powered talent matching for smarter internal hiring.<br>
          <span style="font-size:12px;">&copy; ${new Date().getFullYear()} Succedify, Inc.</span>
        </div>
      </div>
    </div>
  `;
}

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required." }, { status: 400 });
    }

    const supabase = await getSupabaseServerClient();
    const {data} = await supabase.from('wait_list').select('*').eq('email', email);
    if (data && data.length > 0) {
      return NextResponse.json({ error: "User already in waitlist." }, { status: 400 });
    }


    await supabase.from('wait_list').insert({ email });

    // Send a beautiful welcome email using Resend and Succedify-inspired HTML
    const emailResponse = await resend.emails.send({
      from: "Succedify <waitlist@support.succedify.com>",
      to: email,
      subject: "Welcome to the Succedify Waitlist!",
      html: waitlistWelcomeHtml({ email }),
      text:
        `Welcome to the Succedify Waitlist!\n\n` +
        `Thank you for joining as an early supporter.\n\n` +
        `We'll keep you posted with news and early access opportunities.\n\n` +
        `- The Succedify Team\nsuccedify.com`
    });

    if (emailResponse.error) {
      return NextResponse.json({ error: "Failed to send the welcome email." }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      message: "Welcome email sent to waitlist registrant."
    });
  } catch (e) {
    return NextResponse.json({ error: "An error occurred while processing your request." }, { status: 500 });
  }
}
