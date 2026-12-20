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

    const screen = document.getElementById("loading-screen");

    if (!screen) return;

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