const button = document.querySelector(".menu-toggle");
const menu = document.querySelector("#nav-menu");

button.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("open");
    button.textContent = isOpen ? "×" : "☰";
    button.setAttribute("aria-expanded", isOpen);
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
