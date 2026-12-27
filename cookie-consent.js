/* ==================================================
   HERO!NE-Z PROJECT
   OFFICIAL WEBSITE
   COOKIE CONSENT & ANALYTICS MANAGEMENT
================================================== */

(() => {

    "use strict";

    /* ==================================================
       基本設定
    ================================================== */

    const CONSENT_KEY = "heroinez_cookie_consent";
    const CONSENT_VERSION = 1;

    const GTM_ID = "GTM-W8B6N7LB";
    const GA4_ID = "G-TKRS3FX24Z";

    const PRIVACY_URL = new URL(
        "/privacy.html",
        window.location.origin
    ).href;

    const IS_PRODUCTION =
        window.location.hostname === "heroinez.github.io";

    const IS_NOVEL_PLAYER =
        document.getElementById("novel-game") !== null;

    /* 二重実行防止 */

    if (window.HeroinezCookieConsent) return;

    /* ==================================================
       内部状態
    ================================================== */

    let currentConsent = null;
    let analyticsLoaded = false;
    let initialized = false;

    let banner = null;
    let settingsButton = null;
    let previousFocus = null;
    let loadingObserver = null;

    /* ==================================================
       Google Analytics 初期停止
    ================================================== */

    window["ga-disable-" + GA4_ID] = true;

    /* ==================================================
       同意状態の取得
    ================================================== */

    function getConsent() {

        try {

            const saved = localStorage.getItem(
                CONSENT_KEY
            );

            if (!saved) return null;

            const data = JSON.parse(saved);

            if (data.version !== CONSENT_VERSION) {
                return null;
            }

            if (
                data.status !== "accepted" &&
                data.status !== "rejected"
            ) {
                return null;
            }

            return data.status;

        } catch (error) {

            return null;

        }

    }

    /* ==================================================
       同意状態の保存
    ================================================== */

    function saveConsent(status) {

        if (
            status !== "accepted" &&
            status !== "rejected"
        ) {
            return false;
        }

        try {

            localStorage.setItem(
                CONSENT_KEY,
                JSON.stringify({
                    version: CONSENT_VERSION,
                    status: status,
                    updatedAt: new Date().toISOString()
                })
            );

            return true;

        } catch (error) {

            return false;

        }

    }

    /* ==================================================
       Googleタグ用データレイヤー
    ================================================== */

    function prepareDataLayer() {

        window.dataLayer = window.dataLayer || [];

        if (typeof window.gtag !== "function") {

            window.gtag = function () {

                window.dataLayer.push(arguments);

            };

        }

    }

    /* ==================================================
       Google Consent Mode 初期設定
    ================================================== */

    function prepareGoogleConsent() {

        prepareDataLayer();

        window.gtag("consent", "default", {

            analytics_storage: "denied",

            ad_storage: "denied",

            ad_user_data: "denied",

            ad_personalization: "denied"

        });

    }

    /* ==================================================
       Googleタグの読み込み
    ================================================== */

    function loadAnalytics() {

        if (currentConsent !== "accepted") return;

        if (!IS_PRODUCTION) return;

        if (analyticsLoaded) return;

        prepareDataLayer();

        window["ga-disable-" + GA4_ID] = false;

        window.gtag("consent", "update", {

            analytics_storage: "granted",

            ad_storage: "denied",

            ad_user_data: "denied",

            ad_personalization: "denied"

        });

        window.gtag("set", {

            allow_google_signals: false,

            allow_ad_personalization_signals: false

        });

        window.gtag("js", new Date());

        const googleScript =
            document.createElement("script");

        googleScript.id = "heroinez-google-tag";

        googleScript.async = true;

        googleScript.src =
            "https://www.googletagmanager.com/gtm.js?id="
            + encodeURIComponent(GTM_ID);

        analyticsLoaded = true;

        googleScript.addEventListener("error", () => {

            analyticsLoaded = false;

            googleScript.remove();

            console.warn(
                "HERO!NE-Z: Googleタグを読み込めませんでした。"
            );

        });

        document.head.appendChild(googleScript);

    }

    /* ==================================================
       アクセス解析用Cookieの判定
    ================================================== */

    function isAnalyticsCookie(name) {

        return (

            name === "_ga" ||

            name.startsWith("_ga_") ||

            name === "_gid" ||

            name === "_gat" ||

            name.startsWith("_gat_") ||

            name === "_gac" ||

            name.startsWith("_gac_") ||

            name.startsWith("_gcl_")

        );

    }

    /* ==================================================
       Cookie削除対象パス
    ================================================== */

    function getCookiePaths() {

        const paths = new Set(["/"]);

        const segments =
            window.location.pathname
                .split("/")
                .filter(Boolean);

        let currentPath = "";

        segments.forEach(segment => {

            currentPath += "/" + segment;

            paths.add(currentPath);

            paths.add(currentPath + "/");

        });

        return [...paths];

    }

    /* ==================================================
       アクセス解析用Cookieの削除
    ================================================== */

    function deleteAnalyticsCookies() {

        const cookies = document.cookie.split(";");

        const hostname = window.location.hostname;

        const paths = getCookiePaths();

        const domains = [

            "",

            hostname,

            "." + hostname

        ];

        cookies.forEach(cookie => {

            const name = cookie
                .split("=")[0]
                .trim();

            if (!isAnalyticsCookie(name)) return;

            paths.forEach(path => {

                domains.forEach(domain => {

                    let expiredCookie =

                        name + "=" +

                        "; Max-Age=0" +

                        "; Expires=Thu, 01 Jan 1970 00:00:00 GMT" +

                        "; Path=" + path;

                    if (domain) {

                        expiredCookie +=
                            "; Domain=" + domain;

                    }

                    document.cookie = expiredCookie;

                });

            });

        });

    }

    /* ==================================================
       アクセス解析の停止
    ================================================== */

    function stopAnalytics() {

        window["ga-disable-" + GA4_ID] = true;

        if (analyticsLoaded) {

            prepareDataLayer();

            window.gtag("consent", "update", {

                analytics_storage: "denied",

                ad_storage: "denied",

                ad_user_data: "denied",

                ad_personalization: "denied"

            });

        }

        deleteAnalyticsCookies();

    }

    /* ==================================================
       同意状態の変更通知
    ================================================== */

    function notifyConsentChange() {

        document.dispatchEvent(

            new CustomEvent(
                "heroinez:consentchange",
                {
                    detail: {

                        status: currentConsent,

                        analyticsAllowed:
                            currentConsent === "accepted"

                    }
                }
            )

        );

    }

    /* ==================================================
       Cookie同意バナーの生成
    ================================================== */

    function createConsentBanner() {

        const element =
            document.createElement("section");

        element.id = "cookie-consent-banner";

        element.className =
            "cookie-consent-banner";

        element.setAttribute(
            "aria-labelledby",
            "cookie-consent-title"
        );

        element.hidden = true;

        element.innerHTML = `

            <div class="cookie-consent-inner">

                <h2 id="cookie-consent-title">

                    COOKIE SETTINGS

                </h2>

                <p class="cookie-consent-description">

                    当サイトでは、サービスの改善および
                    利用状況の分析を目的としてCookieを使用します。
                    アクセス解析用Cookieの使用について、
                    同意または拒否を選択できます。

                </p>

                <p class="cookie-consent-policy">

                    詳細は

                    <a class="cookie-privacy-link">

                        プライバシーポリシー

                    </a>

                    をご確認ください。

                </p>

                <p class="cookie-consent-status"
                   aria-live="polite">

                </p>

                <div class="cookie-consent-actions">

                    <button
                        type="button"
                        id="cookie-accept"
                        class="cookie-consent-button">

                        同意する

                    </button>

                    <button
                        type="button"
                        id="cookie-reject"
                        class="cookie-consent-button">

                        拒否する

                    </button>

                </div>

                <p class="cookie-consent-message"
                   role="status">

                </p>

            </div>

        `;

        const privacyLink =
            element.querySelector(
                ".cookie-privacy-link"
            );

        privacyLink.href = PRIVACY_URL;

        if (IS_NOVEL_PLAYER) {

            privacyLink.target = "_blank";

            privacyLink.rel = "noopener noreferrer";

        }

        element.querySelector(
            "#cookie-accept"
        ).addEventListener("click", () => {

            handleConsent("accepted");

        });

        element.querySelector(
            "#cookie-reject"
        ).addEventListener("click", () => {

            handleConsent("rejected");

        });

        document.body.appendChild(element);

        return element;

    }

    /* ==================================================
       現在の設定状態を表示
    ================================================== */

    function updateStatus() {

        if (!banner) return;

        const statusElement =
            banner.querySelector(
                ".cookie-consent-status"
            );

        if (currentConsent === "accepted") {

            statusElement.textContent =
                "現在の設定：同意済み";

        } else if (currentConsent === "rejected") {

            statusElement.textContent =
                "現在の設定：拒否済み";

        } else {

            statusElement.textContent =
                "現在の設定：未選択";

        }

    }

    /* ==================================================
       バナーの配置調整
       全画面表示・ノベルゲーム対応
    ================================================== */

    function updateBannerPosition() {

        if (!banner) return;

        const openDialog =
            document.querySelector(
                "dialog[open]"
            );

        const target =

            openDialog ||

            document.fullscreenElement ||

            document.body;

        if (banner.parentElement !== target) {

            target.appendChild(banner);

        }

    }

    /* ==================================================
       バナー表示
    ================================================== */

    function showBanner(moveFocus = false) {

        if (!banner) return;

        previousFocus = document.activeElement;

        updateBannerPosition();

        updateStatus();

        banner.querySelector(
            ".cookie-consent-message"
        ).textContent = "";

        banner.hidden = false;

        if (settingsButton) {

            settingsButton.setAttribute(
                "aria-expanded",
                "true"
            );

        }

        if (moveFocus) {

            banner.querySelector(
                "#cookie-accept"
            ).focus();

        }

    }

    /* ==================================================
       バナー非表示
    ================================================== */

    function hideBanner() {

        if (!banner) return;

        banner.hidden = true;

        if (settingsButton) {

            settingsButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

        if (
            previousFocus &&
            previousFocus !== document.body &&
            document.contains(previousFocus)
        ) {

            previousFocus.focus();

        }

    }

    /* ==================================================
       ローディング演出との連動
    ================================================== */

    function showAfterLoading() {

        if (currentConsent !== null) return;

        const loadingScreen =
            document.getElementById(
                "loading-screen"
            );

        if (!loadingScreen) {

            showBanner();

            return;

        }

        if (loadingObserver) {

            loadingObserver.disconnect();

        }

        loadingObserver =
            new MutationObserver(() => {

                const screen =
                    document.getElementById(
                        "loading-screen"
                    );

                if (!screen) {

                    loadingObserver.disconnect();

                    loadingObserver = null;

                    if (currentConsent === null) {

                        showBanner();

                    }

                }

            });

        loadingObserver.observe(
            document.body,
            {
                childList: true,
                subtree: true
            }
        );

    }

    /* ==================================================
       同意・拒否の処理
    ================================================== */

    function handleConsent(status) {

        if (
            status !== "accepted" &&
            status !== "rejected"
        ) {

            return;

        }

        const wasAnalyticsLoaded =
            analyticsLoaded;

        const saved = saveConsent(status);

        if (!saved) {

            currentConsent = "rejected";

            stopAnalytics();

            notifyConsentChange();

            updateStatus();

            banner.querySelector(
                ".cookie-consent-message"
            ).textContent =

                "設定を保存できませんでした。" +

                "現在のページではアクセス解析を停止します。";

            return;

        }

        currentConsent = status;

        if (status === "accepted") {

            loadAnalytics();

        } else {

            stopAnalytics();

        }

        notifyConsentChange();

        hideBanner();

        /*
           読み込み済みのGoogleタグを完全に
           ページから取り除くため、同意撤回時は
           ページを再読み込みする。
        */

        if (
            status === "rejected" &&
            wasAnalyticsLoaded
        ) {

            window.location.reload();

        }

    }

    /* ==================================================
       COOKIE SETTINGS ボタン
    ================================================== */

    function createSettingsButton() {

        const button =
            document.createElement("button");

        button.type = "button";

        button.className =
            "cookie-settings-link";

        button.textContent =
            "COOKIE SETTINGS";

        button.setAttribute(
            "aria-controls",
            "cookie-consent-banner"
        );

        button.setAttribute(
            "aria-expanded",
            "false"
        );

        button.addEventListener("click", () => {

            if (banner && !banner.hidden) {

                hideBanner();

            } else {

                showBanner(true);

            }

        });

        return button;

    }

    /* ==================================================
       通常ページへの設定ボタン設置
    ================================================== */

    function installFooterSettings() {

        const container =
            document.createElement("div");

        container.className =
            "footer-cookie-settings";

        settingsButton =
            createSettingsButton();

        container.appendChild(settingsButton);

        const privacyFooter =
            document.querySelector(
                ".footer-privacy"
            );

        const footer =
            document.querySelector(
                ".site-footer"
            );

        if (privacyFooter) {

            privacyFooter.insertAdjacentElement(
                "afterend",
                container
            );

        } else if (footer) {

            footer.appendChild(container);

        } else {

            document.body.appendChild(container);

        }

    }

    /* ==================================================
       SIDE STORYへの設定ボタン設置
    ================================================== */

    function installNovelSettings() {

        const container =
            document.createElement("div");

        container.className =
            "novel-cookie-settings";

        settingsButton =
            createSettingsButton();

        container.appendChild(settingsButton);

        const settingsContent =
            document.querySelector(
                ".novel-settings-content"
            );

        const exitButton =
            document.querySelector(
                ".novel-exit-button"
            );

        if (exitButton) {

            exitButton.insertAdjacentElement(
                "beforebegin",
                container
            );

        } else if (settingsContent) {

            settingsContent.appendChild(
                container
            );

        } else {

            installFooterSettings();

        }

    }

    /* ==================================================
       別タブとの設定同期
    ================================================== */

    window.addEventListener("storage", event => {

        if (!initialized) return;

        if (
            event.key !== CONSENT_KEY &&
            event.key !== null
        ) {

            return;

        }

        const nextConsent = getConsent();

        if (nextConsent === currentConsent) return;

        const wasAnalyticsLoaded =
            analyticsLoaded;

        currentConsent = nextConsent;

        if (currentConsent === "accepted") {

            loadAnalytics();

            hideBanner();

        } else {

            stopAnalytics();

            if (currentConsent === null) {

                showAfterLoading();

            } else {

                hideBanner();

            }

        }

        notifyConsentChange();

        if (
            currentConsent !== "accepted" &&
            wasAnalyticsLoaded
        ) {

            window.location.reload();

        }

    });

    /* ==================================================
       ブラウザの戻る・進むへの対応
    ================================================== */

    window.addEventListener("pageshow", event => {

        if (!event.persisted || !initialized) return;

        if (getConsent() !== currentConsent) {

            window.location.reload();

        }

    });

    /* ==================================================
       全画面表示への対応
    ================================================== */

    document.addEventListener(
        "fullscreenchange",
        () => {

            updateBannerPosition();

        }
    );

    /* ==================================================
       キーボード操作への対応
    ================================================== */

    document.addEventListener("keydown", event => {

        if (

            event.key === "Escape" &&

            banner &&

            !banner.hidden &&

            currentConsent !== null

        ) {

            event.preventDefault();

            event.stopPropagation();

            hideBanner();

        }

    }, true);

    /* ==================================================
       外部連携用インターフェース
    ================================================== */

    window.HeroinezCookieConsent = Object.freeze({

        getStatus() {

            return currentConsent;

        },

        isAnalyticsAllowed() {

            return currentConsent === "accepted";

        },

        openSettings() {

            showBanner(true);

        }

    });

    /* ==================================================
       初期化
    ================================================== */

    function initializeConsent() {

        if (initialized) return;

        initialized = true;

        prepareGoogleConsent();

        currentConsent = getConsent();

        banner = createConsentBanner();

        if (IS_NOVEL_PLAYER) {

            installNovelSettings();

            const settingsPanel =
                document.getElementById(
                    "novel-settings-panel"
                );

            if (settingsPanel) {

                settingsPanel.addEventListener(
                    "close",
                    () => {

                        if (
                            banner &&
                            settingsPanel.contains(banner)
                        ) {

                            document.body.appendChild(
                                banner
                            );

                            if (currentConsent !== null) {

                                hideBanner();

                            }

                        }

                    }
                );

            }

        } else {

            installFooterSettings();

        }

        if (currentConsent === "accepted") {

            loadAnalytics();

        } else {

            stopAnalytics();

        }

        notifyConsentChange();

        if (currentConsent === null) {

            showAfterLoading();

        }

    }

    /* ==================================================
       ページ読み込み後に実行
    ================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initializeConsent,
            {
                once: true
            }
        );

    } else {

        initializeConsent();

    }

})();