import { searchProducts } from "@/lib/ebay";
import { NextResponse } from "next/server";

/**
 * GET /api/search?q={keyword}&page={page}&condition={condition}&minPrice={min}&maxPrice={max}
 * Proxies search requests to eBay Browse API with credential security.
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const page = parseInt(searchParams.get("page") || "1", 10);
    const condition = searchParams.get("condition") || "ALL";
    const minPrice = searchParams.get("minPrice") || undefined;
    const maxPrice = searchParams.get("maxPrice") || undefined;

    // Validate required parameters
    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { error: "Search query is required. Provide a 'q' parameter." },
        { status: 400 }
      );
    }

    if (page < 1 || isNaN(page)) {
      return NextResponse.json(
        { error: "Invalid page number." },
        { status: 400 }
      );
    }

    const results = await searchProducts(query.trim(), {
      page,
      condition,
      minPrice,
      maxPrice,
    });

    return NextResponse.json(results);
  } catch (error) {
    console.error("Search API error:", error.message);

    // Don't expose internal error details to the client
    if (error.message.includes("credentials")) {
      return NextResponse.json(
        { error: "Server configuration error. Please contact the administrator." },
        { status: 500 }
      );
    }

    if (error.message.includes("authentication")) {
      return NextResponse.json(
        { error: "Authentication with eBay API failed. Please try again later." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { error: "Failed to fetch search results. Please try again." },
      { status: 500 }
    );
  }
}
