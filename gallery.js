/* ========================================
   HERO!NE-Z PROJECT
   ILLUSTRATION GALLERY SYSTEM
======================================== */

(() => {

    "use strict";

    /* ========================================
       HTML要素の取得
    ======================================== */

    const galleryList =
        document.getElementById("gallery-list");

    const galleryEmpty =
        document.getElementById("gallery-empty");

    const modal =
        document.getElementById("gallery-modal");

    const modalEpisode =
        document.getElementById("gallery-modal-episode");

    const modalTitle =
        document.getElementById("gallery-modal-title");

    const modalImage =
        document.getElementById("gallery-modal-image");

    const modalComment =
        document.getElementById("gallery-modal-comment");

    const modalStoryLink =
        document.getElementById("gallery-modal-story-link");

    const modalClose =
        document.getElementById("gallery-modal-close");

    const modalImageArea =
        modal.querySelector(".gallery-modal-image-area");

    const modalCommentArea =
        modal.querySelector(".gallery-modal-comment-area");

    /* ========================================
       公開済みデータの取得
       最新エピソード順に整列
    ======================================== */

    const episodes = (
        Array.isArray(window.HEROINEZ_GALLERY_DATA)
            ? window.HEROINEZ_GALLERY_DATA
            : []
    )
        .filter(episode =>
            episode.published === true &&
            Array.isArray(episode.illustrations) &&
            episode.illustrations.length > 0
        )
        .sort((a, b) => b.episode - a.episode);

    /* ========================================
       モーダル管理
    ======================================== */

    let activeEpisode = null;
    let activeIndex = 0;
    let lastFocusedElement = null;

    /* ========================================
       HTML要素生成
    ======================================== */

    function createElement(tag, className, text) {

        const element = document.createElement(tag);

        if (className) {
            element.className = className;
        }

        if (text !== undefined) {
            element.textContent = text;
        }

        return element;

    }

    /* ========================================
       エピソード番号
    ======================================== */

    function formatEpisode(number) {

        return "EPISODE " +
            String(number).padStart(3, "0");

    }

    /* ========================================
       アイコン生成
    ======================================== */

    function createIcon(className) {

        const icon = createElement("i", className);

        icon.setAttribute("aria-hidden", "true");

        return icon;

    }

    /* ========================================
       左右ボタン生成
    ======================================== */

    function createArrow(prefix, direction) {

        const isPrev = direction === "prev";

        const button = createElement(
            "button",
            `${prefix}-arrow ${prefix}-${direction}`
        );

        button.type = "button";

        button.setAttribute(
            "aria-label",
            isPrev
                ? "前のイラスト"
                : "次のイラスト"
        );

        button.textContent = isPrev ? "❮" : "❯";

        return button;

    }

    /* ========================================
       ドット生成
    ======================================== */

    function createDots(container, count, prefix, callback) {

        container.replaceChildren();

        const dots = [];

        for (let i = 0; i < count; i++) {

            const dot = createElement(
                "button",
                `${prefix}-dot`
            );

            dot.type = "button";

            dot.setAttribute(
                "aria-label",
                `イラスト${i + 1}を表示`
            );

            dot.addEventListener("click", () => {
                callback(i);
            });

            container.appendChild(dot);

            dots.push(dot);

        }

        return dots;

    }

    /* ========================================
       ドット表示更新
    ======================================== */

    function updateDots(dots, index) {

        dots.forEach((dot, i) => {

            const isActive = i === index;

            dot.classList.toggle(
                "is-active",
                isActive
            );

            dot.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

    }

    /* ========================================
       インデックス循環処理
    ======================================== */

    function normalizeIndex(index, length) {

        return ((index % length) + length) % length;

    }

    /* ========================================
       スワイプ操作
    ======================================== */

    function enableSwipe(element, onPrev, onNext) {

        let startX = 0;
        let startY = 0;
        let tracking = false;
        let suppressClickUntil = 0;

        element.addEventListener(
            "touchstart",
            event => {

                if (event.touches.length !== 1) {

                    tracking = false;

                    return;

                }

                startX = event.touches[0].clientX;
                startY = event.touches[0].clientY;

                tracking = true;

            },
            { passive: true }
        );

        element.addEventListener(
            "touchend",
            event => {

                if (!tracking) {
                    return;
                }

                tracking = false;

                const touch = event.changedTouches[0];

                if (!touch) {
                    return;
                }

                const diffX = touch.clientX - startX;
                const diffY = touch.clientY - startY;

                if (
                    Math.abs(diffX) < 50 ||
                    Math.abs(diffX) < Math.abs(diffY) * 1.3
                ) {
                    return;
                }

                suppressClickUntil = Date.now() + 400;

                if (diffX > 0) {

                    onPrev();

                } else {

                    onNext();

                }

            },
            { passive: true }
        );

        element.addEventListener(
            "touchcancel",
            () => {

                tracking = false;

            }
        );

        element.addEventListener(
            "click",
            event => {

                if (Date.now() < suppressClickUntil) {

                    event.preventDefault();

                    event.stopImmediatePropagation();

                }

            },
            true
        );

    }

    /* ========================================
       代表イラストカード生成
    ======================================== */

    function createCard(illustration, onOpen) {

        const card = createElement(
            "button",
            "gallery-card"
        );

        card.type = "button";

        card.setAttribute(
            "aria-label",
            `${illustration.title}を拡大表示`
        );

        const imageArea = createElement(
            "span",
            "gallery-card-image-area"
        );

        imageArea.style.display = "block";

        const image = createElement(
            "img",
            "gallery-card-image"
        );

        image.src = illustration.src;

        image.alt =
            illustration.alt ||
            illustration.title ||
            "";

        image.loading = "lazy";
        image.decoding = "async";
        image.draggable = false;

        const zoom = createElement(
            "span",
            "gallery-card-zoom"
        );

        zoom.appendChild(
            createIcon("fa-solid fa-magnifying-glass-plus")
        );

        imageArea.append(image, zoom);

        const content = createElement(
            "span",
            "gallery-card-content"
        );

        content.style.display = "block";

        const title = createElement(
            "span",
            "gallery-card-title",
            illustration.title
        );

        content.appendChild(title);

        card.append(imageArea, content);

        card.addEventListener("click", () => {

            onOpen(card);

        });

        return card;

    }

    /* ========================================
       エピソード別代表イラスト生成

       一覧画面では1枚目のみ表示
       切り替え操作は拡大画面のみ
    ======================================== */

    function createSlider(episode) {

        const slider = createElement(
            "div",
            "gallery-slider is-single"
        );

        slider.setAttribute(
            "role",
            "group"
        );

        slider.setAttribute(
            "aria-label",
            `${episode.title}のイラスト`
        );

        const stage = createElement(
            "div",
            "gallery-slider-stage"
        );

        const viewport = createElement(
            "div",
            "gallery-slider-viewport"
        );

        const slide = createElement(
            "div",
            "gallery-slide is-active"
        );

        const card = createCard(
            episode.illustrations[0],
            trigger => {

                openModal(
                    episode,
                    trigger
                );

            }
        );

        slide.appendChild(card);

        viewport.appendChild(slide);

        stage.appendChild(viewport);

        slider.appendChild(stage);

        return slider;

    }

    /* ========================================
       エピソード生成
    ======================================== */

    function createEpisode(episode, isLatest) {

        const section = createElement(
            "section",
            "gallery-episode"
        );

        const header = createElement(
            "div",
            "gallery-episode-header"
        );

        /* 最新話マーク */

        if (isLatest) {

            const badge = createElement(
                "span",
                "gallery-latest-badge",
                "NEW"
            );

            header.appendChild(badge);

        }

        const number = createElement(
            "span",
            "gallery-episode-number",
            formatEpisode(episode.episode)
        );

        const title = createElement(
            "h2",
            "gallery-episode-title",
            `第${episode.episode}話「${episode.title}」`
        );

        header.append(number, title);

        /* 公開日 */

        if (episode.date) {

            const date = createElement(
                "span",
                "gallery-episode-date",
                episode.date
            );

            header.appendChild(date);

        }

        const slider = createSlider(episode);

        section.append(
            header,
            slider
        );

        return section;

    }

    /* ========================================
       モーダル操作ボタン生成
    ======================================== */

    const modalPrev = createArrow(
        "gallery-modal",
        "prev"
    );

    const modalNext = createArrow(
        "gallery-modal",
        "next"
    );

    modalImageArea.append(
        modalPrev,
        modalNext
    );

    const modalControls = createElement(
        "div",
        "gallery-modal-controls"
    );

    const modalCounter = createElement(
        "span",
        "gallery-modal-counter"
    );

    modalCounter.setAttribute(
        "aria-live",
        "polite"
    );

    const modalDotsContainer = createElement(
        "div",
        "gallery-modal-dots"
    );

    modalControls.append(
        modalCounter,
        modalDotsContainer
    );

    modalImageArea.after(modalControls);

    let modalDots = [];

    /* ========================================
       モーダル表示

       毎回1枚目から表示
    ======================================== */

    function openModal(episode, trigger) {

        if (modal.open) {
            return;
        }

        activeEpisode = episode;

        activeIndex = 0;

        lastFocusedElement = trigger;

        const count = episode.illustrations.length;

        modalDots = createDots(
            modalDotsContainer,
            count,
            "gallery-modal",
            showModalSlide
        );

        const isSingle = count === 1;

        modalPrev.hidden = isSingle;

        modalNext.hidden = isSingle;

        modalControls.hidden = isSingle;

        modalImageArea.classList.toggle(
            "is-single",
            isSingle
        );

        showModalSlide(0);

        modalTitle.setAttribute("tabindex", "-1");

        modalTitle.setAttribute("autofocus", "");

        modal.showModal();

        document.body.classList.add(
            "gallery-modal-open"
        );

        modalTitle.focus({
            preventScroll: true
        });

        modal.scrollTop = 0;

        requestAnimationFrame(() => {

            if (modal.open) {

                modal.scrollTop = 0;

            }

        });

    }

    /* ========================================
       モーダル内イラスト切り替え
    ======================================== */

    function showModalSlide(index) {

        if (!activeEpisode) {
            return;
        }

        const illustrations =
            activeEpisode.illustrations;

        const count = illustrations.length;

        activeIndex = normalizeIndex(
            index,
            count
        );

        const illustration =
            illustrations[activeIndex];

        /* エピソード番号 */

        modalEpisode.textContent =
            formatEpisode(activeEpisode.episode);

        /* イラストタイトル */

        modalTitle.textContent =
            illustration.title;

        /* イラスト */

        modalImage.classList.remove(
            "is-changing"
        );

        modalImage.src =
            illustration.src;

        modalImage.alt =
            illustration.alt ||
            illustration.title ||
            "";

        modalImage.draggable = false;

        void modalImage.offsetWidth;

        modalImage.classList.add(
            "is-changing"
        );

        /* 裏話 */

        modalComment.textContent =
            illustration.comment || "";

        modalCommentArea.hidden =
            !illustration.comment;

        /* カクヨムリンク */

        const url = activeEpisode.kakuyomuUrl;

        let validUrl = false;

        if (url) {

            try {

                const parsedUrl = new URL(url);

                validUrl =
                    parsedUrl.protocol === "https:" &&
                    parsedUrl.hostname === "kakuyomu.jp";

            } catch {

                validUrl = false;

            }

        }

        if (validUrl) {

            modalStoryLink.href = url;

            modalStoryLink.hidden = false;

        } else {

            modalStoryLink.removeAttribute("href");

            modalStoryLink.hidden = true;

        }

        /* 枚数表示 */

        modalCounter.textContent =
            `${activeIndex + 1} / ${count}`;

        updateDots(
            modalDots,
            activeIndex
        );

        /*
           一覧画面とは同期しない。
           一覧画面は常に代表イラストを維持。
        */

    }

    /* ========================================
       モーダル内左右操作
    ======================================== */

    modalPrev.addEventListener("click", () => {

        showModalSlide(activeIndex - 1);

    });

    modalNext.addEventListener("click", () => {

        showModalSlide(activeIndex + 1);

    });

    /* ========================================
       モーダル内スワイプ操作
    ======================================== */

    enableSwipe(

        modalImageArea,

        () => {

            if (
                activeEpisode &&
                activeEpisode.illustrations.length > 1
            ) {

                showModalSlide(activeIndex - 1);

            }

        },

        () => {

            if (
                activeEpisode &&
                activeEpisode.illustrations.length > 1
            ) {

                showModalSlide(activeIndex + 1);

            }

        }

    );

    /* ========================================
       モーダル内キーボード操作
    ======================================== */

    modal.addEventListener("keydown", event => {

        if (
            !activeEpisode ||
            activeEpisode.illustrations.length <= 1
        ) {
            return;
        }

        if (event.key === "ArrowLeft") {

            event.preventDefault();

            showModalSlide(activeIndex - 1);

        }

        if (event.key === "ArrowRight") {

            event.preventDefault();

            showModalSlide(activeIndex + 1);

        }

    });

    /* ========================================
       モーダルを閉じる
    ======================================== */

    function closeModal() {

        if (modal.open) {

            modal.close();

        }

    }

    /* ×ボタン */

    modalClose.addEventListener(
        "click",
        closeModal
    );

    /* 背景クリック */

    modal.addEventListener("click", event => {

        if (event.target !== modal) {
            return;
        }

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            closeModal();

        }

    });

    /* Escキー */

    modal.addEventListener("cancel", event => {

        event.preventDefault();

        closeModal();

    });

    /* 閉じた後の処理 */

    modal.addEventListener("close", () => {

        document.body.classList.remove(
            "gallery-modal-open"
        );

        const focusTarget = lastFocusedElement;

        activeEpisode = null;

        activeIndex = 0;

        lastFocusedElement = null;

        modalImage.removeAttribute("src");

        if (focusTarget) {

            focusTarget.focus({
                preventScroll: true
            });

        }

    });

    /* ========================================
       ギャラリー一覧の表示
    ======================================== */

    function renderGallery() {

        galleryList.replaceChildren();

        if (episodes.length === 0) {

            galleryEmpty.hidden = false;

            return;

        }

        galleryEmpty.hidden = true;

        episodes.forEach((episode, index) => {

            const section = createEpisode(
                episode,
                index === 0
            );

            galleryList.appendChild(section);

        });

    }

    /* ========================================
       初期化
    ======================================== */

    renderGallery();

})();