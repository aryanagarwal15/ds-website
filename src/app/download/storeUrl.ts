import { APP_STORE_PROVIDER_TOKEN, APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site";
import type { DownloadTracking } from "./tracking";

/**
 * Store links that carry where the visitor came from, so an install can be
 * traced back to its source instead of reading "Play Store, no referrer".
 *
 * Google Play: the source rides in `referrer`. Play hands it to the app on its
 * first open, the app's analytics SDK reads it, and GA4 records it as the
 * user's first source. Veda's Acquisition page sorts it into a channel.
 *
 * App Store: Apple only counts campaign links (`pt` + `ct`) in App Store
 * Connect's own reports, in total and only for people who share analytics
 * with developers. No token, no campaign: the link stays plain.
 */

export type StoreSource = {
    source: string;
    medium: string;
    campaign: string | null;
    content: string | null;
};

/** A visit with no tag of its own still came through our website. */
const DEFAULT_SOURCE: StoreSource = {
    source: "website",
    medium: "download",
    campaign: null,
    content: null,
};

/** Letters, digits and a few separators only, so a tag can never break the store URL. */
function tidy(value: string | null | undefined, max = 100): string | null {
    if (!value) return null;
    const v = value.replace(/[^\p{L}\p{N}_.@-]+/gu, "_").replace(/^_+|_+$/g, "").slice(0, max);
    return v || null;
}

export function storeSource(tracking: DownloadTracking | null): StoreSource {
    if (!tracking) return DEFAULT_SOURCE;
    const { utm, ref } = tracking;
    // A bare ?ref=handle is a creator's link (see tracking.ts); Veda files
    // utm_medium=influencer under Influencers with the handle as the detail.
    const fromRef = !utm.source && !utm.medium && ref;
    return {
        source: tidy(utm.source) ?? (fromRef ? "ref" : DEFAULT_SOURCE.source),
        medium: tidy(utm.medium) ?? (fromRef ? "influencer" : DEFAULT_SOURCE.medium),
        campaign: tidy(utm.campaign) ?? (fromRef ? tidy(ref) : null),
        content: tidy(utm.content),
    };
}

export function playStoreUrl(tracking: DownloadTracking | null): string {
    const s = storeSource(tracking);
    const referrer = new URLSearchParams({ utm_source: s.source, utm_medium: s.medium });
    if (s.campaign) referrer.set("utm_campaign", s.campaign);
    if (s.content) referrer.set("utm_content", s.content);
    return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(referrer.toString())}`;
}

/** App Store Connect's link generator allows campaign names of up to 30 characters. */
export function appStoreCampaign(tracking: DownloadTracking | null): string {
    const s = storeSource(tracking);
    return [s.source, s.medium, s.campaign]
        .filter(Boolean)
        .join("-")
        .toLowerCase()
        .slice(0, 30);
}

export function appStoreUrl(tracking: DownloadTracking | null): string {
    if (!APP_STORE_PROVIDER_TOKEN) return APP_STORE_URL;
    const q = new URLSearchParams({
        pt: APP_STORE_PROVIDER_TOKEN,
        ct: appStoreCampaign(tracking),
        mt: "8",
    });
    return `${APP_STORE_URL}?${q.toString()}`;
}
