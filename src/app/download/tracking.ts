export type DownloadTracking = {
    /** Influencer or campaign id, e.g. InstaUser1234 */
    ref: string | null;
    utm: {
        source: string | null;
        medium: string | null;
        campaign: string | null;
        content: string | null;
        term: string | null;
    };
};

function first(value: string | string[] | undefined): string | null {
    if (value == null) return null;
    const v = (Array.isArray(value) ? value[0] : value).trim();
    return v || null;
}

/** Parse ?ref=, standard utm_* params and our own from/page/spot from /download URLs. */
export function parseDownloadTracking(
    searchParams: Record<string, string | string[] | undefined> | undefined,
): DownloadTracking | null {
    if (!searchParams) return null;

    // Our own store buttons send from/page/spot (see storeLink); stored as utm source/medium/content.
    const own = first(searchParams.from) === "website";
    // Links shared from the app send ?s=<what was shared> (story, verse, chat, meditation, app),
    // kept short so the link reads cleanly in a WhatsApp message. Veda files medium "invite"
    // under Our own channels > Devotee invites, with the campaign as the detail.
    const shared = first(searchParams.s);
    const utm = {
        source: first(searchParams.utm_source) ?? (own ? "website" : shared ? "app_share" : null),
        medium: first(searchParams.utm_medium) ?? (own ? first(searchParams.page) : shared ? "invite" : null),
        campaign: first(searchParams.utm_campaign) ?? (shared && !own ? shared : null),
        content: first(searchParams.utm_content) ?? (own ? first(searchParams.spot) : null),
        term: first(searchParams.utm_term),
    };

    const ref =
        first(searchParams.ref) ??
        first(searchParams.track) ??
        utm.campaign;

    const hasUtm = Object.values(utm).some(Boolean);
    if (!ref && !hasUtm) return null;

    return { ref, utm };
}

export function hasDownloadTracking(tracking: DownloadTracking | null): tracking is DownloadTracking {
    return tracking !== null;
}
