import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

interface Context {
  params: undefined;
}

export async function POST(request: NextRequest, context: Context) {
  const body: { amount: number } = await request.json();
  const { amount = 1 } = body;

  const blogs = await fetch('https://dummyjson.com/posts')

  return NextResponse.json({ data: blogs });
}
