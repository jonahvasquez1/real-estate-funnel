import { NextRequest, NextResponse } from "next/server";
import { getValuation } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const result = await getValuation({
      address: body.address,
      borough: body.borough,
      unit: body.unit || "",
      bedrooms: body.bedrooms,
      bathrooms: body.bathrooms,
      sqft: body.sqft || "Unknown",
      propertyType: body.propertyType,
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Estimate error:", error);
    return NextResponse.json(
      { error: "Failed to generate valuation" },
      { status: 500 }
    );
  }
}
