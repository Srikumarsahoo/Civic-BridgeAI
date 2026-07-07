import { NextResponse } from "next/server";
import {
  createTrackingId,
  inferServiceFromText,
  maskContact,
  simplifyComplaint
} from "@/lib/data";
import type { Complaint, LanguageCode } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      description?: string;
      location?: string;
      urgency?: Complaint["urgency"];
      contact?: string;
      language?: LanguageCode;
    };

    if (!body.description?.trim() || !body.location?.trim()) {
      return NextResponse.json({ error: "Description and location are required." }, { status: 400 });
    }

    const service = inferServiceFromText(`${body.description} ${body.location}`);
    const now = new Date();
    const complaint: Complaint = {
      id: crypto.randomUUID(),
      trackingId: createTrackingId(),
      category: service.category,
      serviceCode: service.serviceCode,
      title: service.title,
      description: body.description,
      cleanDescription: simplifyComplaint(body.description, body.location),
      location: body.location,
      urgency: body.urgency ?? "normal",
      department: service.department,
      status: "submitted",
      slaHours: service.category === "streets" ? 72 : 168,
      createdAt: now.toISOString(),
      contactMasked: maskContact(body.contact ?? ""),
      language: body.language ?? "en",
      timeline: [
        {
          status: "submitted",
          note: "Complaint received and routed by CivicBridge AI.",
          actor: "CivicBridge AI",
          date: now.toLocaleString("en-IN", {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "Asia/Kolkata"
          })
        }
      ]
    };

    return NextResponse.json(complaint, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not create complaint." }, { status: 500 });
  }
}
