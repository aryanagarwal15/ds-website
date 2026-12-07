// src/app/download/DownloadRedirect.tsx
"use client";

import { useEffect } from "react";
import type { DownloadTracking } from "./tracking";

interface Props {
    redirectUrl: string;
    platform: "ios" | "android";
    serverIp: string;
    serverUserAgent: string;
    serverReferrer: string;
    tracking: DownloadTracking | null;
}

function getDeviceName(ua: string): { deviceName: string; osVersion: string } {
    if (/iPhone/.test(ua)) {
        return {
            deviceName: "iPhone",
            osVersion: ua.match(/OS (\d+_\d+)/)?.[1]?.replace("_", ".") || "Unknown",
        };
    } else if (/iPad/.test(ua)) {
        return {
            deviceName: "iPad",
            osVersion: ua.match(/OS (\d+_\d+)/)?.[1]?.replace("_", ".") || "Unknown",
        };
    } else if (/Android/.test(ua)) {
        return {
            deviceName: ua.match(/\(.*?\)/)?.[0]?.replace(/[()]/g, "") || "Android Device",
            osVersion: ua.match(/Android (\d+(\.\d+)*)/)?.[1] || "Unknown",
        };
    }
    return { deviceName: "Unknown", osVersion: "Unknown" };
}

async function getLocationInfo() {
    try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        return {
            ip: data.ip || "Unknown",
            country: data.country_name || "Unknown",
            city: data.city || "Unknown",
            region: data.region || "Unknown",
        };
    } catch {
        return { ip: "Unknown", country: "Unknown", city: "Unknown", region: "Unknown" };
    }
}

const UNKNOWN_LOCATION = { ip: "Unknown", country: "Unknown", city: "Unknown", region: "Unknown" };

/** Waits for a promise, but never longer than `ms`; on timeout or error gives `fallback`. */
function within<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
    return new Promise((resolve) => {
        const timer = setTimeout(() => resolve(fallback), ms);
        promise.then(
            (value) => { clearTimeout(timer); resolve(value); },
            () => { clearTimeout(timer); resolve(fallback); },
        );
    });
}

/**
 * Records the click. `keepalive` lets the request finish after the page has
 * moved on to the store; a browser that refuses keepalive here gets a plain
 * request instead. Either way the redirect waits at most a short moment.
 */
async function sendAnalytics(body: string) {
    const url = "https://api.divinesarathi.in/generic/download-analytics";
    const post = (keepalive: boolean) =>
        fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive });
    // A keepalive request still in flight after 800 ms counts as sent: it outlives the page.
    const sent = await within(post(true).then(() => true, () => false), 800, true);
    if (!sent) await within(post(false).then(() => true, () => false), 800, false);
}

async function getBatteryInfo() {
    try {
        const nav = navigator as any;
        if (nav.getBattery) {
            const battery = await nav.getBattery();
            return {
                level: Math.round(battery.level * 100),
                charging: battery.charging,
            };
        }
    } catch { }
    return null;
}

export default function DownloadRedirect({
    redirectUrl,
    platform,
    serverIp,
    serverUserAgent,
    serverReferrer,
    tracking,
}: Props) {
    useEffect(() => {
        async function collectAndRedirect() {
            const ua = navigator.userAgent;
            const device = getDeviceName(ua);
            // Both lookups run together and are capped, so a slow network never
            // keeps the visitor from their store for long.
            const [location, battery] = await Promise.all([
                within(getLocationInfo(), 500, UNKNOWN_LOCATION),
                within(getBatteryInfo(), 300, null),
            ]);
            const conn = (navigator as any).connection;

            const deviceInfo = {
                // Device
                userAgent: ua,
                platform,
                deviceName: device.deviceName,
                osVersion: device.osVersion,
                redirectUrl,
                timestamp: new Date().toISOString(),

                // Screen
                screen: {
                    width: window.screen.width,
                    height: window.screen.height,
                    orientation: window.screen.orientation?.type || "Unknown",
                    pixelRatio: window.devicePixelRatio || 1,
                },

                // Browser
                browser: {
                    language: navigator.language || "Unknown",
                    platform: navigator.platform || "Unknown",
                    onLine: navigator.onLine,
                    cookiesEnabled: navigator.cookieEnabled,
                    vendor: navigator.vendor || "Unknown",
                },

                // Hardware
                hardware: {
                    memory: (navigator as any).deviceMemory || "Unknown",
                    cores: navigator.hardwareConcurrency || "Unknown",
                },

                // Battery
                battery,

                // Connection
                connection: {
                    type: conn?.type || "Unknown",
                    effectiveType: conn?.effectiveType || "Unknown",
                    downlink: conn?.downlink || "Unknown",
                    rtt: conn?.rtt || "Unknown",
                },

                // Location (from IP)
                location,

                // Server-side info
                serverIp,
                referrer: document.referrer || serverReferrer || "Unknown",
                ...(tracking ? { tracking } : {}),
            };
            
            await sendAnalytics(JSON.stringify(deviceInfo));

            // Always redirect
            window.location.href = redirectUrl;
        }

        collectAndRedirect();
    }, [redirectUrl, platform, serverIp, serverUserAgent, serverReferrer, tracking]);

    return (
        <div className="min-h-screen bg-[#fdf6ee] flex flex-col items-center justify-center">
            <img src="/images/logo.webp" alt="DivineSarathi" className="h-12 mb-6 animate-pulse" />
            <p className="font-cormorant text-[1.2rem] text-[#D9712C]">
                Redirecting you to the app...
            </p>
        </div>
    );
}
