import { NextRequest, NextResponse } from "next/server";
import { readFile, writeFile } from "fs/promises";
import path from "path";

const LEADS_FILE = path.join(process.cwd(), "data", "leads.json");

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const lead = {
      name: body.name,
      email: body.email,
      phone: body.phone || "",
      address: body.address,
      borough: body.borough,
      unit: body.unit || "",
      bedrooms: body.bedrooms,
      bathrooms: body.bathrooms,
      sqft: body.sqft || "",
      propertyType: body.propertyType,
      timestamp: new Date().toISOString(),
    };

    let leads = [];
    try {
      const data = await readFile(LEADS_FILE, "utf-8");
      leads = JSON.parse(data);
    } catch {
      leads = [];
    }

    leads.push(lead);
    await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Lead save error:", error);
    return NextResponse.json(
      { error: "Failed to save lead" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const data = await readFile(LEADS_FILE, "utf-8");
    const leads = JSON.parse(data);
    return NextResponse.json(leads);
  } catch {
    return NextResponse.json([]);
  }
}
