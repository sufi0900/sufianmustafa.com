import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      error: "PDF export is not available in the Cloudflare Workers runtime.",
    },
    { status: 501 }
  );
}
