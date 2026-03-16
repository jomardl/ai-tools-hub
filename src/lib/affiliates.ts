import { affiliatePrograms } from "@/data/affiliates";
import type { AffiliateProgram } from "@/types/affiliate";

export function getAffiliateLink(affiliateId: string): string {
  const program = affiliatePrograms[affiliateId];
  if (!program) return "#";

  const url = new URL(program.baseUrl);
  if (program.trackingParam && program.trackingId) {
    url.searchParams.set(program.trackingParam, program.trackingId);
  }
  return url.toString();
}

export function getAffiliateProgram(
  affiliateId: string
): AffiliateProgram | undefined {
  return affiliatePrograms[affiliateId];
}

export function trackClick(
  toolSlug: string,
  affiliateId: string,
  page: string
): void {
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    const payload = JSON.stringify({
      toolSlug,
      affiliateId,
      page,
      timestamp: Date.now(),
    });
    navigator.sendBeacon(
      "/api/track",
      new Blob([payload], { type: "application/json" })
    );
  }
}
