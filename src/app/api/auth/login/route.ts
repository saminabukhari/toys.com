import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { password } = await req.json();

  // .env se ADMIN_PASSWORD compare ho raha hai
  if (password === process.env.ADMIN_PASSWORD) {
    const cookieStore = await cookies();
    
    // Yahan hum ek simple auth cookie set kar rahe hain
    cookieStore.set("admin_session", "true", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 24 hours
      path: "/",
    });

    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}