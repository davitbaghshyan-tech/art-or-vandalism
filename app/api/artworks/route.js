import { NextResponse } from "next/server";
import artworks from "@/lib/artworks";

export async function GET() {
  return NextResponse.json({ artworks });
}
