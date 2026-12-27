
const button = document.querySelector(".menu-toggle");
const menu = document.querySelector("#nav-menu");

if (button && menu) {
    button.addEventListener("click", function () {
        const isOpen = menu.classList.toggle("open");
        button.textContent = isOpen ? "×" : "☰";
        button.setAttribute("aria-expanded", isOpen);
    });
}

// =========================
// 共通シェアボタン
// =========================

const shareSection = document.createElement("section");

shareSection.className = "site-share";

shareSection.innerHTML = `
    <h2>SHARE</h2>

    <p class="share-description">
        このページをシェアする
    </p>

    <div class="share-buttons">

        <a class="share-button share-x"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="Xでシェアする">
            <i class="fa-brands fa-x-twitter"></i>
            <span>X</span>
        </a>

        <a class="share-button share-line"
           target="_blank"
           rel="noopener noreferrer"
           aria-label="LINEでシェアする">
            <i class="fa-brands fa-line"></i>
            <span>LINE</span>
        </a>

        <button type="button"
                class="share-button share-copy"
                aria-label="URLをコピーする">
            <i class="fa-solid fa-link"></i>
            <span>COPY</span>
        </button>

        <button type="button"
                class="share-button share-native"
                aria-label="ページを共有する">
            <i class="fa-solid fa-arrow-up-from-bracket"></i>
            <span>SHARE</span>
        </button>

    </div>

    <p class="share-status"
       role="status"
       aria-live="polite"></p>
`;

document.body.appendChild(shareSection);

const shareURL = window.location.href;
const shareTitle = document.title;

const xShare = shareSection.querySelector(".share-x");
const lineShare = shareSection.querySelector(".share-line");
const copyShare = shareSection.querySelector(".share-copy");
const nativeShare = shareSection.querySelector(".share-native");
const shareStatus = shareSection.querySelector(".share-status");

xShare.href =
    "https://twitter.com/intent/tweet?text="
    + encodeURIComponent(shareTitle)
    + "&url="
    + encodeURIComponent(shareURL);

lineShare.href =
    "https://social-plugins.line.me/lineit/share?url="
    + encodeURIComponent(shareURL);

// コピー完了メッセージ

let shareMessageTimer;

function showShareMessage(message) {

    clearTimeout(shareMessageTimer);

    shareStatus.textContent = message;

    shareMessageTimer = setTimeout(() => {
        shareStatus.textContent = "";
    }, 3000);

}

// URLコピー

async function copyPageURL() {

    try {

        await navigator.clipboard.writeText(shareURL);

        showShareMessage("COPIED! URLをコピーしました");

    } catch (error) {

        window.prompt(
            "以下のURLをコピーしてください。",
            shareURL
        );

    }

}

copyShare.addEventListener("click", copyPageURL);

// 端末標準のシェア機能

nativeShare.addEventListener("click", async () => {

    if (navigator.share) {

        try {

            await navigator.share({
                title: shareTitle,
                url: shareURL
            });

        } catch (error) {

            if (error.name !== "AbortError") {
                await copyPageURL();
            }

        }

    } else {

        await copyPageURL();

    }

});

// =========================
// 共通フッター
// =========================

const footer = document.createElement("footer");

footer.className = "site-footer";

footer.innerHTML = `
    <h2>OFFICIAL LINKS</h2>

    <div class="footer-social-links">

        <a href="https://www.youtube.com/@HEROiNE-Z.Official"
           target="_blank" rel="noopener noreferrer"
           class="social-youtube">
            <i class="fa-brands fa-youtube"></i>
            <span>YouTube</span>
        </a>

        <a href="https://x.com/heroine_z6"
           target="_blank" rel="noopener noreferrer"
           class="social-x">
            <i class="fa-brands fa-x-twitter"></i>
            <span>X</span>
        </a>

        <a href="https://www.instagram.com/heroine_z.official/"
           target="_blank" rel="noopener noreferrer"
           class="social-instagram">
            <i class="fa-brands fa-instagram"></i>
            <span>Instagram</span>
        </a>

        <a href="https://www.tiktok.com/@heroinez_official"
           target="_blank" rel="noopener noreferrer"
           class="social-tiktok">
            <i class="fa-brands fa-tiktok"></i>
            <span>TikTok</span>
        </a>

        <a href="https://nico.ms/user/139352662"
           target="_blank" rel="noopener noreferrer"
           class="social-niconico">
            <i class="fa-solid fa-tv"></i>
            <span>ニコニコ動画</span>
        </a>

        <a href="https://kakuyomu.jp/users/HEROiNEZ"
           target="_blank" rel="noopener noreferrer"
           class="social-kakuyomu">
            <i class="fa-solid fa-book-open"></i>
            <span>カクヨム</span>
        </a>

    </div>

<div class="footer-contact">
    <a href="${new URL("contact.html", document.currentScript.src).href}">
        <i class="fa-solid fa-envelope" aria-hidden="true"></i>
        CONTACT
    </a>
</div>

<div class="footer-privacy">
    <a href="${new URL("privacy.html", document.currentScript.src).href}">
        PRIVACY POLICY
    </a>
</div>

<div class="footer-credit">

        <p class="footer-project-name">
            HERO!NE-Z PROJECT
        </p>

        <p class="footer-designer">
            Website Designed by MIO SHIRAKABA
        </p>

        <p class="footer-copyright">
            &copy; 2027 HERO!NE-Z PROJECT
        </p>

    </div>
`;

document.body.appendChild(footer);

// SNSアイコン用ライブラリ

const iconStylesheet = document.createElement("link");

iconStylesheet.rel = "stylesheet";

iconStylesheet.href =
    "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css";

document.head.appendChild(iconStylesheet);

// =========================
// 共通ファビコン設定
// =========================

const favicon = document.createElement("link");

favicon.rel = "icon";
favicon.type = "image/png";

favicon.href = new URL(
    "images/logo.png",
    document.currentScript.src
).href;

document.head.appendChild(favicon);

// スマートフォン用アイコン

const appleIcon = document.createElement("link");

appleIcon.rel = "apple-touch-icon";
appleIcon.href = favicon.href;

document.head.appendChild(appleIcon);

/* =========================
   ローディング画面
========================= */

(() => {

    // ローディング演出の対象ページ

    const currentPage =
        window.location.pathname.split("/").pop()
        || "index.html";

   const loadingPages = [
    "index.html",
    "news.html",
    "about.html",
    "character.html",
    "story.html",
    "music.html",
    "schedule.html",
    "special.html",
    "side-story.html",
    "contact.html",
    "privacy.html",
    "secret.html"
];

    // 個別記事・個別プロフィールでは表示しない

    if (!loadingPages.includes(currentPage)) return;

    // ローディング画面の取得

    let screen = document.getElementById("loading-screen");

    // 存在しない場合は自動生成

    if (!screen) {

        screen = document.createElement("div");

        screen.id = "loading-screen";

        screen.innerHTML = `
            <div id="loading-characters"></div>

            <p id="loading-member-name"></p>

            <p id="loading-text">NOW LOADING...</p>

            <div class="loading-progress">
                <div class="loading-progress-bar"></div>
            </div>
        `;

        document.body.prepend(screen);

    }

    const members = [
        {
            name: "赤羽舞歌",
            image: "maika.png",
            color: "#ff3333",
            birthday: "08-01"
        },
        {
            name: "青柳七海",
            image: "nanami.png",
            color: "#3366ff",
            birthday: "10-05"
        },
        {
            name: "緑谷果音",
            image: "kanon.png",
            color: "#33cc88",
            birthday: "05-24"
        },
        {
            name: "黄瀬知春",
            image: "chiharu.png",
            color: "#ffdd33",
            birthday: "11-03"
        },
        {
            name: "白樺美緒",
            image: "mio.png",
            color: "#ffffff",
            birthday: "04-22"
        },
        {
            name: "黒澤悠月",
            image: "yuzuki.png",
            color: "#999999",
            birthday: "01-22"
        }
    ];

    const characters =
        document.getElementById("loading-characters");

    const memberName =
        document.getElementById("loading-member-name");

    const loadingText =
        document.getElementById("loading-text");

    const today = new Date();

    const date =
        String(today.getMonth() + 1).padStart(2, "0")
        + "-"
        + String(today.getDate()).padStart(2, "0");

    const birthdayMember = members.find(
        member => member.birthday === date
    );

    const isRare =
        !birthdayMember && Math.random() < 0.05;

    let selectedMembers;

    if (birthdayMember) {

        selectedMembers = [birthdayMember];

        memberName.textContent =
            "HAPPY BIRTHDAY! " + birthdayMember.name;

    } else if (isRare) {

        selectedMembers = members;

        characters.classList.add("rare");

        memberName.textContent = "HERO!NE-Z";

    } else {

        const randomMember = members[
            Math.floor(Math.random() * members.length)
        ];

        selectedMembers = [randomMember];

        memberName.textContent = randomMember.name;

    }

    if (isRare) {

        screen.style.setProperty(
            "--loading-color", "#ffffff"
        );

        screen.style.setProperty(
            "--loading-bar",
            "linear-gradient(90deg, #ff3333, #3366ff, #33cc88, #ffdd33, #ffffff, #999999)"
        );

    } else {

        const color = selectedMembers[0].color;

        screen.style.setProperty(
            "--loading-color", color
        );

        screen.style.setProperty(
            "--loading-bar", color
        );

    }

    selectedMembers.forEach((member, index) => {

        const img = document.createElement("img");

        img.src = "images/loading/" + member.image;

        img.alt = member.name;

        img.style.animationDelay =
            (index * 0.12) + "s";

        characters.appendChild(img);

    });

    loadingText.textContent = "NOW LOADING...";

    screen.classList.add("active");

    setTimeout(() => {

        screen.classList.add("fade-out");

        setTimeout(() => {

            screen.remove();

        }, 600);

    }, 2000);

})();

/* =========================
   TOP スクロール演出
========================= */

(() => {

    const sections =
        document.querySelectorAll(".top-section");

    if (!sections.length) return;

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.1
        }
    );

    sections.forEach(section => {

        section.classList.add("reveal");

        observer.observe(section);

    });

})();

/* =========================
   ページトップへ戻るボタン
========================= */

(() => {

    const backToTop = document.createElement("button");

    backToTop.type = "button";
    backToTop.className = "back-to-top";

    backToTop.setAttribute(
        "aria-label", "ページの最上部へ戻る"
    );

    backToTop.innerHTML =
        '<i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';

    document.body.appendChild(backToTop);

    // スクロール位置に応じて表示・非表示

    function updateBackToTop() {

        backToTop.classList.toggle(
            "visible",
            window.scrollY >= 300
        );

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    updateBackToTop();

    // ページ最上部へ移動

    backToTop.addEventListener("click", () => {

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "instant" : "smooth"
        });

    });

})();

/* =========================
   HOMEへ戻るボタン
========================= */

(() => {

    const path = window.location.pathname;

    // TOPページでは表示しない

    if (path.endsWith("/") || path.endsWith("/index.html")) return;

    document.body.classList.add("has-home-button");

    const homeButton = document.createElement("a");

    homeButton.className = "back-to-top home-button";

    homeButton.href =
        window.location.pathname.includes("/news/")
            ? "../index.html"
            : "index.html";

    homeButton.setAttribute(
        "aria-label", "TOPページへ戻る"
    );

    homeButton.innerHTML =
        '<i class="fa-solid fa-house" aria-hidden="true"></i>';

    document.body.appendChild(homeButton);

})();

/* =========================
   プロフィールナビゲーション
   前後のメンバーへの移動
========================= */

(() => {

    const memberGroups = [

        // HERO!NE-Z

        [
            "maika.html",
            "nanami.html",
            "kanon.html",
            "chiharu.html",
            "mio.html",
            "yuzuki.html"
        ],

        // G-GIRLS'

        [
            "akane.html",
            "miyabi.html",
            "marina.html",
            "rinka.html",
            "mashiro.html",
            "manami.html"
        ]

    ];

    const currentPage =
        window.location.pathname.split("/").pop();

    const navigation =
        document.querySelector(".profile-navigation");

    if (!navigation) return;

    const currentGroup = memberGroups.find(
        group => group.includes(currentPage)
    );

    if (!currentGroup) return;

    const currentIndex =
        currentGroup.indexOf(currentPage);

    const previousIndex =
        (currentIndex - 1 + currentGroup.length)
        % currentGroup.length;

    const nextIndex =
        (currentIndex + 1)
        % currentGroup.length;

    navigation.classList.add("three-buttons");

    navigation.innerHTML = `
        <a href="${currentGroup[previousIndex]}">
            ← PREV MEMBER
        </a>

        <a href="character.html">
            MEMBER LIST
        </a>

        <a href="${currentGroup[nextIndex]}">
            NEXT MEMBER →
        </a>
    `;

})();

/* =========================
   共通追加ナビゲーション
========================= */

(() => {

    const navMenu = document.getElementById("nav-menu");

    if (!navMenu) return;

    const basePath =
        window.location.pathname.includes("/news/")
            ? "../"
            : "";

   const links = [
    ["schedule-nav", "schedule.html", "SCHEDULE"],
    ["special-nav", "special.html", "SPECIAL"],
    ["contact-nav", "contact.html", "CONTACT"],
    ["secret-nav", "secret.html", "？？？"]
];

    links.forEach(([className, file, label]) => {

        const link =
            navMenu.querySelector("." + className)
            || document.createElement("a");

        link.classList.add(className);

        link.href = basePath + file;

        link.textContent = label;

        navMenu.appendChild(link);

    });

})();

/* =========================
   共通ヘッダーロゴ
========================= */

(() => {

    const header = document.querySelector("header");

    if (!header) return;

    if (header.querySelector(".header-logo")) return;

    const isNewsArticle =
        window.location.pathname.includes("/news/");

    const basePath = isNewsArticle ? "../" : "";

    const headerLogo = document.createElement("a");

    headerLogo.className = "header-logo";

    headerLogo.href = basePath + "index.html";

    headerLogo.setAttribute(
        "aria-label",
        "HERO!NE-Z PROJECT TOPページへ戻る"
    );

    headerLogo.innerHTML = `
        <img
            src="${basePath}images/logo.png"
            alt="HERO!NE-Z PROJECT公式ロゴ"
        >
    `;

    header.prepend(headerLogo);

})();
/* ==================================================
   COOKIE CONSENT & ANALYTICS
   共通読み込み設定
================================================== */

(() => {

    "use strict";

    const baseURL = new URL(
        "./",
        document.currentScript.src
    );

    /* Cookie同意専用CSS */

    if (!document.getElementById("heroinez-cookie-css")) {

        const cookieStylesheet =
            document.createElement("link");

        cookieStylesheet.id =
            "heroinez-cookie-css";

        cookieStylesheet.rel =
            "stylesheet";

        cookieStylesheet.href = new URL(
            "cookie-consent.css",
            baseURL
        ).href;

        document.head.appendChild(
            cookieStylesheet
        );

    }

    /* Cookie同意専用JavaScript */

    if (!document.getElementById("heroinez-cookie-js")) {

        const cookieScript =
            document.createElement("script");

        cookieScript.id =
            "heroinez-cookie-js";

        cookieScript.src = new URL(
            "cookie-consent.js",
            baseURL
        ).href;

        cookieScript.async = true;

        document.body.appendChild(
            cookieScript
        );

    }

})();
