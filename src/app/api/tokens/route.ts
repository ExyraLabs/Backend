import { NextRequest, NextResponse } from "next/server";
import { findCoinsBySymbol, getTokenPrice } from "@/lib/coingecko";
import { createApiResponse, createErrorResponse } from "@/utils";
import { HTTP_STATUS } from "@/constants";

// GET /api/tokens - Search tokens by symbol or name
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get("symbol");
    const id = searchParams.get("id");

    if (!symbol && !id) {
      return NextResponse.json(
        createErrorResponse("Either 'symbol' or 'id' parameter is required"),
        { status: HTTP_STATUS.BAD_REQUEST }
      );
    }

    if (symbol) {
      // Search by symbol
      const coins = await findCoinsBySymbol(symbol);

      if (coins.length === 0) {
        return NextResponse.json(
          createErrorResponse(`No tokens found for symbol: ${symbol}`),
          { status: HTTP_STATUS.NOT_FOUND }
        );
      }

      return NextResponse.json(
        createApiResponse({
          tokens: coins,
          count: coins.length,
        }),
        { status: HTTP_STATUS.OK }
      );
    }

    if (id) {
      // Get price for specific token ID
      const priceData = await getTokenPrice(id);

      if (!priceData) {
        return NextResponse.json(
          createErrorResponse(`Token not found: ${id}`),
          { status: HTTP_STATUS.NOT_FOUND }
        );
      }

      return NextResponse.json(
        createApiResponse({
          id,
          price: priceData.price,
          change24h: priceData.change24h,
          marketCap: priceData.marketCap,
          lastUpdated: new Date().toISOString(),
        }),
        { status: HTTP_STATUS.OK }
      );
    }
  } catch (error) {
    console.error("Error in tokens API:", error);

    return NextResponse.json(createErrorResponse("Internal server error"), {
      status: HTTP_STATUS.INTERNAL_SERVER_ERROR,
    });
  }
}
