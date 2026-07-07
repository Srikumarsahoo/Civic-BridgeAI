import { NextResponse } from "next/server";
import { getComplaintByTrackingId } from "@/lib/data";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ trackingId: string }> }
) {
  const { trackingId } = await params;
  const complaint = getComplaintByTrackingId(trackingId);

  if (!complaint) {
    return NextResponse.json({ error: "Complaint not found." }, { status: 404 });
  }

  return NextResponse.json(complaint);
}
