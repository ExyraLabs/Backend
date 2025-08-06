import { NextRequest, NextResponse } from "next/server";
import { createApiResponse } from "@/utils";
import { HTTP_STATUS } from "@/constants";

export async function GET(request: NextRequest) {
  try {
    const healthData = {
      status: "healthy",
      timestamp: new Date().toISOString(),
      version: "1.0.0",
      environment: process.env.NODE_ENV || "development",
      uptime: process.uptime(),
      memory: process.memoryUsage(),
    };

    return NextResponse.json(createApiResponse(healthData), {
      status: HTTP_STATUS.OK,
    });
  } catch (error) {
    console.error("Health check failed:", error);

    return NextResponse.json(
      createApiResponse(undefined, "Health check failed", false),
      { status: HTTP_STATUS.INTERNAL_SERVER_ERROR }
    );
  }
}
