import { NextResponse } from "next/server";
import { searchServices } from "@/lib/data";
import type { ServiceCategory } from "@/lib/types";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  const category = url.searchParams.get("category") as ServiceCategory | null;

  return NextResponse.json(searchServices(query, category ?? undefined));
}
