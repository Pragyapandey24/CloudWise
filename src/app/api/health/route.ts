import { NextResponse } from "next/server";
import { ABES_CLOUD_CONFIG } from "@/config/abes-cloud";
import {
  getConfigReadinessSummary,
  getDatabaseEnvStatus,
} from "@/utils/system-status";

export const dynamic = "force-dynamic";

/**
 * GET /api/health
 * Reports real runtime status without faking database connectivity
 * or leaking environment secrets.
 */
export async function GET() {
  const readiness = getConfigReadinessSummary();
  const database = getDatabaseEnvStatus();

  return NextResponse.json(
    {
      status: "ok",
      service: ABES_CLOUD_CONFIG.app.name,
      version: ABES_CLOUD_CONFIG.app.version,
      timestamp: new Date().toISOString(),
      pricingReadiness: {
        configured: readiness.pricingConfigured,
        total: readiness.pricingTotal,
        currencyConfigured: readiness.currencyConfigured,
        isReady: readiness.isPricingReady,
      },
      database,
    },
    { status: 200 },
  );
}
