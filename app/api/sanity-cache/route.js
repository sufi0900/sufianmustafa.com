import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    {
      status: "disconnected",
      message: "Sanity CMS backend has been disconnected. Blog content is now Git-native.",
    },
    { status: 410 }
  );
}

export async function POST() {
  return NextResponse.json(
    {
      status: "disconnected",
      message: "Sanity CMS backend has been disconnected. Blog content is now Git-native.",
    },
    { status: 410 }
  );
}
