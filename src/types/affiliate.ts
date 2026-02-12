export interface AffiliateProgram {
  id: string;
  name: string;
  baseUrl: string;
  trackingParam: string;
  trackingId: string;
  commission: string;
  cookieDays: number;
}

export interface AffiliateClick {
  toolSlug: string;
  affiliateId: string;
  page: string;
  timestamp: number;
}
