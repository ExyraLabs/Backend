import { NextRequest, NextResponse } from "next/server";
import { GasCostService } from "@/lib/uniswap";
import { createApiResponse, createErrorResponse } from "@/utils";
import { HTTP_STATUS, GAS_LIMITS } from "@/constants";

// GET /api/gas - Get current gas prices and estimates
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gasUnits = searchParams.get("gasUnits");
    const speed =
      (searchParams.get("speed") as "safe" | "standard" | "fast") || "standard";
    const ethPrice = parseFloat(searchParams.get("ethPrice") || "3000");

    // Default to simple transfer gas limit if not specified
    const gasLimit = gasUnits ? BigInt(gasUnits) : GAS_LIMITS.SIMPLE_TRANSFER;

    // Calculate gas costs
    const gasEstimate = await GasCostService.calculateGasCosts(
      gasLimit,
      ethPrice,
      speed
    );

    // Get estimates for all speeds
    const allEstimates = await Promise.all([
      GasCostService.calculateGasCosts(gasLimit, ethPrice, "safe"),
      GasCostService.calculateGasCosts(gasLimit, ethPrice, "standard"),
      GasCostService.calculateGasCosts(gasLimit, ethPrice, "fast"),
    ]);

    const [safeEstimate, standardEstimate, fastEstimate] = allEstimates;

    return NextResponse.json(
      createApiResponse({
        currentEstimate: gasEstimate,
        allEstimates: {
          safe: {
            gasPriceGwei: safeEstimate.gasPriceGwei,
            gasCostEth: safeEstimate.gasCostEth,
            gasCostUsdc: safeEstimate.gasCostUsdc,
            estimatedTime: "5-10 minutes",
          },
          standard: {
            gasPriceGwei: standardEstimate.gasPriceGwei,
            gasCostEth: standardEstimate.gasCostEth,
            gasCostUsdc: standardEstimate.gasCostUsdc,
            estimatedTime: "2-5 minutes",
          },
          fast: {
            gasPriceGwei: fastEstimate.gasPriceGwei,
            gasCostEth: fastEstimate.gasCostEth,
            gasCostUsdc: fastEstimate.gasCostUsdc,
            estimatedTime: "< 2 minutes",
          },
        },
        gasLimits: {
          simpleTransfer: GAS_LIMITS.SIMPLE_TRANSFER.toString(),
          erc20Transfer: GAS_LIMITS.ERC20_TRANSFER.toString(),
          uniswapSwap: GAS_LIMITS.UNISWAP_SWAP.toString(),
          contractInteraction: GAS_LIMITS.CONTRACT_INTERACTION.toString(),
        },
        timestamp: new Date().toISOString(),
      }),
      { status: HTTP_STATUS.OK }
    );
  } catch (error) {
    console.error("Error in gas API:", error);

    return NextResponse.json(
      createErrorResponse("Failed to fetch gas estimates"),
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    );
  }
}
