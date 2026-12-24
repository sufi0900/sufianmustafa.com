import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      status: "disconnected",
      message: "Sanity webhook has been disconnected. Content is now managed directly in Git.",
    },
    { status: 410 }
  );
}

export async function GET() {
  return NextResponse.json(
    {
      status: "disconnected",
      message: "Sanity webhook has been disconnected. Content is now managed directly in Git.",
    },
    { status: 410 }
  );
}
