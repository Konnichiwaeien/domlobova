export const siteOrigin = "https://dobro.domlobova.ru";
export const campaignsUrl = siteOrigin + "/campaigns";

export function campaignUrl(identifier: string) {
  return campaignsUrl + "/" + encodeURIComponent(identifier);
}
