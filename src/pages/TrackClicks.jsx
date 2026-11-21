
/**
 * INTERNAL CAMPAIGN CLICK-TRACKING PAGE
 *
 * Purpose:
 * Handles marketing campaign links, records link clicks and unique
 * visitors through Google Apps Script, and redirects users to the
 * appropriate app store (Android or iOS).
 *
 * Visibility:
 * This is a utility/redirect page, not a user-facing application page.
 * It is accessed only through campaign URLs (e.g. /go/001) and is not
 * intended to appear in the website's normal navigation or page content.
 *
 */

import React, { useEffect, useRef, useState } from "react";

const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbwYzMLYKFN12S-yap_vVcMJ4FavsHlLTCcUFIzjbS46ONg5mlpIyjwdY-hyxv6GqD6ecA/exec";

const ANDROID_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.peaktew.apps";

const IOS_STORE_URL =
    "https://apps.apple.com/us/app/peaktew/id6504442833";

function detectPlatform() {
    const ua = navigator.userAgent;

    if (/android/i.test(ua)) return "android";

    if (/iPhone|iPad|iPod/i.test(ua)) return "ios";

    if (
        navigator.platform === "MacIntel" &&
        navigator.maxTouchPoints > 1
    ) {
        return "ios";
    }

    return null;
}

function getVisitorId() {
    const key = "peaktew_visitor_id";

    try {
        let visitorId = localStorage.getItem(key);

        if (!visitorId) {
            visitorId = globalThis.crypto?.randomUUID
                ? globalThis.crypto.randomUUID()
                : "visitor_" +
                  Math.random().toString(36).substring(2) +
                  Date.now().toString(36);

            localStorage.setItem(key, visitorId);
        }

        return visitorId;
    } catch {
        return (
            "visitor_" +
            Math.random().toString(36).substring(2) +
            Date.now().toString(36)
        );
    }
}

export default function TrackClicks() {
    const [message, setMessage] = useState(
        "Taking you to PeakTew..."
    );

    const startedRef = useRef(false);

    useEffect(() => {
        if (startedRef.current) return;
        startedRef.current = true;

        async function trackAndRedirect() {
            // Read the campaign code from the URL path.
            // Example: /go/001 -> 001
            const campaignCode = window.location.pathname
                .split("/")
                .filter(Boolean)
                .pop();

            if (!campaignCode || !campaignCode.trim()) {
                setMessage("This link is invalid.");
                return;
            }

            if (!APPS_SCRIPT_URL) {
                setMessage("Tracking service is not configured.");
                return;
            }

            const platform = detectPlatform();

            if (!platform) {
                setMessage(
                    "Please open this link on an Android or iOS device."
                );
                return;
            }

            const storeUrl =
                platform === "android"
                    ? ANDROID_STORE_URL
                    : IOS_STORE_URL;

            try {
                const trackingUrl = new URL(APPS_SCRIPT_URL);

                trackingUrl.searchParams.set(
                    "campaignCode",
                    campaignCode.trim()
                );

                trackingUrl.searchParams.set(
                    "platform",
                    platform
                );

                trackingUrl.searchParams.set(
                    "visitorId",
                    getVisitorId()
                );

                console.log("Tracking campaign code:", campaignCode);
                console.log("Detected platform:", platform);

                // Send the tracking request in the background.
                // No Google account cookies are sent.
                const trackingRequest = fetch(
                    trackingUrl.toString(),
                    {
                        method: "GET",
                        mode: "no-cors",
                        credentials: "omit",
                        cache: "no-store",
                        keepalive: true,
                    }
                ).catch((error) => {
                    console.error(
                        "Background tracking failed:",
                        error
                    );
                });

                // Give tracking up to 1.5 seconds before navigating.
                await Promise.race([
                    trackingRequest,
                    new Promise((resolve) =>
                        setTimeout(resolve, 1500)
                    ),
                ]);

                // Redirect to the appropriate app store.
                window.location.replace(storeUrl);

            } catch (error) {
                console.error("Tracking error:", error);

                // Still redirect even if tracking fails.
                window.location.replace(storeUrl);
            }
        }

        trackAndRedirect();
    }, []);

    return (
        <main className="min-h-screen flex items-center justify-center p-6">
            <p className="text-gray-600 text-center">
                {message}
            </p>
        </main>
    );
}
