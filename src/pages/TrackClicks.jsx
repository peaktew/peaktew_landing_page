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

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { useDarkMode } from "../components/DarkModeContext";
import apple from "../assets/apple.png";
import play from "../assets/play.png";

const APPS_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxaHuqV6lAJcVm55cilJuPXQatJEL6S0KgaDEHF3jzwDaHrZtTX4TdXZ5ylQUJXQ9j6UA/exec";
// "https://script.google.com/macros/s/AKfycbzNnmerPPqYbZxois9MDghPTLNV0joOQMlYT485c49Q4S65uYQY4WNHtnStAhNq_7eTlA/exec";

const ANDROID_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.peaktew.apps";

const IOS_STORE_URL =
    "https://apps.apple.com/us/app/peaktew/id6504442833";

const CHOTTULINK_IOS_URL =
    "https://peaktew.chottu.link/go";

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

function getCampaignCode() {
    const parts = window.location.pathname.split("/").filter(Boolean);
    return parts.length ? parts[parts.length - 1].trim() : "";
}

export default function TrackClicks() {
    const { isDarkMode } = useDarkMode();
    const trackedRef = useRef({});

    const campaignCode = getCampaignCode();

    const isValidCampaign =
        Boolean(campaignCode) && campaignCode.toLowerCase() !== "go";

    const androidHref = isValidCampaign
        ? `${ANDROID_STORE_URL}&referrer=${encodeURIComponent(campaignCode)}`
        : ANDROID_STORE_URL;

    const iosHref = isValidCampaign
        ? `${CHOTTULINK_IOS_URL}?campaignCode=${encodeURIComponent(campaignCode)}&_ch_incp=1`
        : IOS_STORE_URL;

    const handleStoreClick = (platform) => {
        if (!isValidCampaign) return;

        const dedupeKey = `${campaignCode}:${platform}`;

        if (trackedRef.current[dedupeKey]) return;

        trackedRef.current[dedupeKey] = true;

        try {
            const trackingUrl = new URL(APPS_SCRIPT_URL);

            trackingUrl.searchParams.set("campaignCode", campaignCode);
            trackingUrl.searchParams.set("platform", platform);
            trackingUrl.searchParams.set("visitorId", getVisitorId());

            const urlString = trackingUrl.toString();
            const queuedByBeacon =
                typeof navigator !== "undefined" &&
                typeof navigator.sendBeacon === "function" &&
                navigator.sendBeacon(urlString);

            if (!queuedByBeacon) {
                fetch(urlString, {
                    method: "GET",
                    mode: "no-cors",
                    credentials: "omit",
                    cache: "no-store",
                    keepalive: true,
                }).catch((error) => {
                    console.error("Background tracking failed:", error);
                });
            }
        } catch (error) {
            console.error("Tracking error:", error);
        }
    };

    return (
        <main
            className={`min-h-[100dvh] w-full px-5 py-6 sm:px-8 sm:py-10 flex flex-col justify-between transition-colors duration-300 ${isDarkMode
                ? "dark bg-[#220239] text-white"
                : "bg-white text-[#220239]"
                }`}
        >
            <div className="w-full max-w-md mx-auto flex-1 flex flex-col justify-center gap-9">

                {/* Heading */}
                <h1 className="section-heading-gradient text-3xl sm:text-5xl font-extrabold tracking-tight text-center">
                    Get PeakTew
                </h1>

                {/* Store Buttons */}
                <div className="flex flex-col items-center gap-6 w-full">

                    <motion.a
                        href={iosHref}
                        rel="noopener noreferrer"
                        onClick={() => handleStoreClick("ios")}
                        whileTap={{ scale: 0.96 }}
                        className="w-full flex items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                        aria-label="Download PeakTew on the App Store"
                    >
                        <img
                            src={apple}
                            alt="Download on the App Store"
                            className="w-full max-w-[270px] h-[76px] sm:max-w-[300px] sm:h-[84px] object-contain"
                        />
                    </motion.a>

                    <motion.a
                        href={androidHref}
                        rel="noopener noreferrer"
                        onClick={() => handleStoreClick("android")}
                        whileTap={{ scale: 0.96 }}
                        className="w-full flex items-center justify-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                        aria-label="Get it on Google Play"
                    >
                        <img
                            src={play}
                            alt="Get it on Google Play"
                            className="w-full max-w-[270px] h-[76px] sm:max-w-[300px] sm:h-[84px] object-contain"
                        />
                    </motion.a>

                </div>
            </div>

            {/* Footer */}
            <p
                className={`mt-8 text-xs sm:text-sm text-center max-w-md mx-auto ${isDarkMode
                    ? "text-purple-200/65"
                    : "text-[#220239]/60"
                    }`}
            >
                If the store doesn't open automatically, please open this link in your browser.
            </p>
        </main>
    );
}
