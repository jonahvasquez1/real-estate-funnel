export interface PropertyDetails {
  address: string;
  borough: string;
  unit: string;
  bedrooms: string;
  bathrooms: string;
  sqft: string;
  propertyType: string;
}

export interface ValuationResult {
  estimatedRange: string;
  analysis: string;
}

export async function getValuation(
  property: PropertyDetails
): Promise<ValuationResult> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey || apiKey === "your-api-key-here") {
    return {
      estimatedRange: "$1,200,000 – $1,450,000",
      analysis:
        "This is a demo valuation. To get real AI-powered estimates, configure your ANTHROPIC_API_KEY in .env.local. Based on comparable properties in the area, this property type typically commands strong interest from buyers in the current NYC market.",
    };
  }

  const prompt = `You are a NYC real estate valuation expert. Based on current NYC real estate market data and trends, estimate the market value of this property. Be realistic and use your knowledge of NYC neighborhoods.

Property Details:
- Address: ${property.address}
- Borough: ${property.borough}
- Unit/Apt: ${property.unit || "N/A"}
- Bedrooms: ${property.bedrooms}
- Bathrooms: ${property.bathrooms}
- Approx Square Feet: ${property.sqft}
- Property Type: ${property.propertyType}

Respond in this exact JSON format (no markdown, no code blocks, just raw JSON):
{
  "estimatedRange": "$X,XXX,XXX – $X,XXX,XXX",
  "analysis": "2-3 sentence market analysis paragraph explaining the valuation, neighborhood trends, and what makes this property valuable."
}`;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) {
    throw new Error(`Claude API error: ${res.status}`);
  }

  const data = await res.json();
  const text = data.content[0].text;

  try {
    return JSON.parse(text) as ValuationResult;
  } catch {
    return {
      estimatedRange: "$1,200,000 – $1,450,000",
      analysis: text,
    };
  }
}
