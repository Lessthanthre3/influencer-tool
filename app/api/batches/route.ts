import { NextResponse } from "next/server";
import { listBatches } from "@/lib/blob";

export async function GET() {
  const batches = await listBatches();
  return NextResponse.json(batches);
}
