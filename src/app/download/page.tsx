import type { Metadata } from "next";
import { headers } from "next/headers";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd, faqLd, mobileAppLd, pageMetadata } from "@/lib/seo";
import DownloadContent from "./DownloadContent";
import DownloadRedirect from "./DownloadRedirect";
import DownloadVisitTracker from "./DownloadVisitTracker";
import { downloadFaqs } from "./faqs";
import { appStoreUrl, playStoreUrl } from "./storeUrl";
import { parseDownloadTracking } from "./tracking";

export const metadata: Metadata = pageMetadata("download", "en");

// Search crawlers get the full page instead of the store redirect, so the
// content gets indexed (Googlebot indexes with an Android user agent).
// AdsBot is deliberately not listed: ads landing checks keep today's redirect.
const CRAWLER_UA =
  /googlebot|google-inspectiontool|bingbot|applebot|duckduckbot|yandexbot|baiduspider|slurp/;

// People who arrive from a search result see the same page the crawler indexed,
// then tap a store button. Everyone else on a phone (Instagram bio, QR codes,
// our own store buttons) still goes straight to their store.
const SEARCH_REFERRER =
  /(^|\.)(google|bing|duckduckgo|yahoo|yandex|ecosia|baidu|brave)\.(com|[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/;

function fromSearch(referrer: string): boolean {
  try {
    return SEARCH_REFERRER.test(new URL(referrer).hostname);
  } catch {
    return false;
  }
}

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function DownloadPage({ searchParams }: PageProps) {
  const headersList = await headers();
  const userAgent = (headersList.get("user-agent") || "").toLowerCase();
  const ipAddress =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const referrer = headersList.get("referer") || "";
  const params = await searchParams;
  const tracking = parseDownloadTracking(params);
  // A store badge clicked on desktop says which store it wants; phones always go to their own.
  const storeParam = Array.isArray(params.store) ? params.store[0] : params.store;

  const isAndroid = userAgent.includes("android");
  const isIOS = /iphone|ipad|ipod/.test(userAgent);
  const isCrawler = CRAWLER_UA.test(userAgent);
  const showPage = isCrawler || fromSearch(referrer);

  // Store links carry the visit's source (see storeUrl.ts), so installs from
  // shares, the website and social stop landing in "no referrer".
  const toAppStore = appStoreUrl(tracking);
  const toPlay = playStoreUrl(tracking);
  const redirectUrl = showPage
    ? null
    : isIOS
      ? toAppStore
      : isAndroid
        ? toPlay
        : storeParam === "ios"
          ? toAppStore
          : storeParam === "android"
            ? toPlay
            : null;

  if (redirectUrl) {
    return (
      <>
        <JsonLd
          data={[
            breadcrumbLd("download"),
            mobileAppLd,
          ]}
        />
        <DownloadRedirect
          redirectUrl={redirectUrl}
          platform={isIOS || (!isAndroid && storeParam === "ios") ? "ios" : "android"}
          serverIp={ipAddress}
          serverUserAgent={userAgent}
          serverReferrer={referrer}
          tracking={tracking}
        />
      </>
    );
  }

  // Desktop, search crawlers, and phones arriving from a search result
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd("download"),
          mobileAppLd,
          faqLd(downloadFaqs),
        ]}
      />
      <DownloadVisitTracker
        tracking={tracking}
        platform={isIOS ? "ios" : isAndroid ? "android" : "desktop"}
        serverIp={ipAddress}
        serverReferrer={referrer}
      />
      <DownloadContent />
    </>
  );
}
