import type { MetadataRoute } from "next";
import { campaignUrl, campaignsUrl, siteOrigin } from "./site";
import { getAllCampaigns } from "./services/landing.service";

export const revalidate = 600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const campaigns = await getAllCampaigns({ throwOnError: true });
  const entries: MetadataRoute.Sitemap = [
    { url: siteOrigin + "/" },
    { url: campaignsUrl },
  ];

  for (const campaign of campaigns) {
    const identifier = campaign.slug || campaign.documentId;
    if (!identifier) continue;
    entries.push({
      url: campaignUrl(identifier),
      lastModified: campaign.updatedAt,
    });
  }
  return entries;
}
