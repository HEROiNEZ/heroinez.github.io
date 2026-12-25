
/* ========================================
   HERO!NE-Z SIDE STORY
   NOVEL GAME ENGINE
======================================== */

"use strict";

/* ========================================
   キャラクター基本データ
======================================== */

const characters = {

    maika: {
        name: "赤羽舞歌",
        color: "#ff3333"
    },

    nanami: {
        name: "青柳七海",
        color: "#3366ff"
    },

    kanon: {
        name: "緑谷果音",
        color: "#33cc88"
    },

    chiharu: {
        name: "黄瀬知春",
        color: "#ffdd33"
    },

    mio: {
        name: "白樺美緒",
        color: "#ffffff"
    },

    yuzuki: {
        name: "黒澤悠月",
        color: "#999999"
    },

    akane: {
        name: "炎摩朱音",
        color: "#ff3333"
    },

    miyabi: {
        name: "水野雅姫",
        color: "#3366ff"
    },

    marina: {
        name: "武智丸莉菜",
        color: "#33cc88"
    },

    rinka: {
        name: "千速燐華",
        color: "#ffdd33"
    },

    mashiro: {
        name: "聖園舞白",
        color: "#ffffff"
    },

    manami: {
        name: "黒瀧真奈美",
        color: "#999999"
    },

    ggirls_five: {
        name: "5人",
        color: "#ffffff"
    },

    narrator: {
        name: "ナレーション",
        color: "#555555"
    }

};

/* ========================================
   テスト用エピソード
======================================== */

/* ========================================
   背景データ
======================================== */

const backgrounds = {

       volcano_audition: {
        image: "backgrounds/volcano_audition.webp",
        fallback: "linear-gradient(135deg, #20232e, #414656)"
    },

        ggirls_lastlive_stage: {
        image: "backgrounds/ggirls_lastlive_stage.webp",
        fallback: "linear-gradient(135deg, #080810, #252535)"
    },

    ggirls_lastlive_backstage: {
        image: "backgrounds/ggirls_lastlive_backstage.webp",
        fallback: "linear-gradient(135deg, #24242c, #484850)"
    },

    ggirls_lastlive_opening: {
        image: "backgrounds/ggirls_lastlive_opening.webp",
        fallback: "linear-gradient(135deg, #3366ff, #9933ff)"
    },

    test_day: {
        image: "",
        fallback: "linear-gradient(135deg, #607d9b, #b8cfe0)"
    },

    test_evening: {
        image: "",
        fallback: "linear-gradient(135deg, #b85c38, #efb36c)"
    },

    test_night: {
        image: "",
        fallback: "linear-gradient(135deg, #10152e, #303d65)"
    }

};

/* ========================================
   背景切替機能
======================================== */

function changeBackground(backgroundId) {

    const background =
        document.getElementById("novel-background");

    const data = backgrounds[backgroundId];

    if (!background || !data) {

        return;

    }

    background.style.backgroundImage = data.image
        ? `url("${data.image}"), ${data.fallback}`
        : data.fallback;

}

/* ========================================
   キャラクター立ち絵表示システム
======================================== */

const characterPositions = {

    left: null,

    center: null,

    right: null

};

/* スマートフォン用固定キャラクター */

let mobileFixedCharacter = null;

/* キャラクター登場・表情変更 */

/* ========================================
   キャラクター画像パス生成
======================================== */

function getCharacterImage(
    characterId,
    costume = "training",
    expression = "normal"
) {
    return `characters/${characterId}/${costume}_${expression}.webp`;
}

function showCharacter(position, characterId, imagePath) {

    if (!Object.hasOwn(characterPositions, position)) {

        return;

    }

    const character = characters[characterId];

    const slot = document.getElementById(
        `character-${position}`
    );

    if (!character || !slot) {

        return;

    }

        const image = document.createElement("img");

    image.src = imagePath;
    image.alt = character.name;
    image.draggable = false;

    characterPositions[position] = characterId;

    const requestId = (Number(slot.dataset.requestId) || 0) + 1;
    slot.dataset.requestId = requestId;

    return image.decode().then(() => {

        if (
            Number(slot.dataset.requestId) === requestId &&
            characterPositions[position] === characterId
        ) {
            slot.replaceChildren(image);
        }

    }).catch(() => {
        console.warn("画像読み込み失敗:", imagePath);
    });

}

/* キャラクター退場 */

function hideCharacter(position) {

    if (!Object.hasOwn(characterPositions, position)) {

        return;

    }

    const slot = document.getElementById(
        `character-${position}`
    );

    if (!slot) {

        return;

    }

    slot.dataset.requestId = (Number(slot.dataset.requestId) || 0) + 1;
    slot.replaceChildren();

    slot.classList.remove("inactive");

    characterPositions[position] = null;

}

/* 全キャラクター退場 */

function clearCharacters() {

    hideCharacter("left");

    hideCharacter("center");

    hideCharacter("right");

}

/* 話者の強調表示 */

function highlightSpeaker(characterId) {

    Object.keys(characterPositions).forEach(position => {

        const slot = document.getElementById(
            `character-${position}`
        );

        if (!slot) {

            return;

        }

        const currentCharacter =
            characterPositions[position];

        const isInactive =
            currentCharacter !== null &&
            characterId !== "narrator" &&
            currentCharacter !== characterId;

        slot.classList.toggle(
            "inactive",
            isInactive
        );

    });

}

/* ========================================
   BGM再生システム
======================================== */

const bgmPlayer =
    document.getElementById("novel-bgm");

let bgmVolume = 0.1;

let currentBgm = null;

/* ========================================
   BGMフェード処理
======================================== */

let bgmFadeTimer = null;

/* フェード処理の解除 */

function cancelBgmFade() {

    if (bgmFadeTimer !== null) {

        clearInterval(bgmFadeTimer);

        bgmFadeTimer = null;

    }

}

/* BGM音量を徐々に変更 */

function fadeBgm(targetVolume, duration = 800, callback = null) {

    cancelBgmFade();

    const startVolume = bgmPlayer.volume;

    const endVolume = Math.max(
        0,
        Math.min(1, targetVolume)
    );

    const startTime = performance.now();

    bgmFadeTimer = setInterval(() => {

        const elapsed = performance.now() - startTime;

        const progress = Math.min(
            elapsed / Math.max(1, duration),
            1
        );

        bgmPlayer.volume =
            startVolume +
            (endVolume - startVolume) * progress;

        if (progress >= 1) {

            cancelBgmFade();

            bgmPlayer.volume = endVolume;

            if (typeof callback === "function") {

                callback();

            }

        }

    }, 20);

}

/* BGM再生・切替 */

function playBgm(filePath) {

    if (!filePath) {

        stopBgm(true);

        return;

    }

    if (currentBgm === filePath && !bgmPlayer.paused) {

        fadeBgm(bgmVolume, 800);

        return;

    }

    cancelBgmFade();

    function startNewBgm() {

        bgmPlayer.pause();

        bgmPlayer.src = filePath;

        bgmPlayer.volume = 0;

        bgmPlayer.loop = true;

        currentBgm = filePath;

        bgmPlayer.play().then(() => {

            if (currentBgm === filePath) {

                fadeBgm(bgmVolume, 800);

            }

        }).catch(error => {

            if (currentBgm === filePath) {

                currentBgm = null;

            }

            console.warn(
                "BGMを再生できませんでした。",
                error
            );

        });

    }

    if (currentBgm && !bgmPlayer.paused) {

        fadeBgm(0, 800, startNewBgm);

    } else {

        startNewBgm();

    }

}


function stopBgm(useFade = false) {

    cancelBgmFade();

    if (useFade && !bgmPlayer.paused) {

        fadeBgm(0, 800, () => {

            bgmPlayer.pause();

            bgmPlayer.currentTime = 0;

            currentBgm = null;

        });

    } else {

        bgmPlayer.pause();

        bgmPlayer.currentTime = 0;

        currentBgm = null;

    }

}

/* BGM音量変更 */

function setBgmVolume(value) {

    bgmVolume = Math.max(
        0,
        Math.min(1, value)
    );

    bgmPlayer.volume = bgmVolume;

}
/* ========================================
   効果音（SE）再生システム
======================================== */

const sePlayer =
    document.getElementById("novel-se");

let seVolume = 0.5;

/* 効果音再生 */

function playSe(filePath) {

    if (!filePath) {

        return;

    }

    sePlayer.pause();

    sePlayer.src = filePath;

    sePlayer.volume = seVolume;

    sePlayer.loop = false;

    sePlayer.play().catch(error => {

        console.warn(
            "効果音を再生できませんでした。",
            error
        );

    });

}

/* 効果音停止 */

function stopSe() {

    sePlayer.pause();

    sePlayer.currentTime = 0;

}

/* 効果音の音量変更 */

function setSeVolume(value) {

    seVolume = Math.max(
        0,
        Math.min(1, value)
    );

    sePlayer.volume = seVolume;
    ambientPlayer.volume = seVolume * ambientGain;

}

/* ========================================
   環境音再生システム
======================================== */

const ambientPlayer = new Audio();
ambientPlayer.preload = "none";
let ambientPath = null;
let ambientGain = 0;
let ambientFadeTimer = null;

function fadeAmbient(target, callback = null) {
    clearInterval(ambientFadeTimer);
    const start = ambientGain;
    const started = performance.now();
    ambientFadeTimer = setInterval(() => {
        const progress = Math.min(1, (performance.now() - started) / 800);
        ambientGain = start + (target - start) * progress;
        ambientPlayer.volume = seVolume * ambientGain;
        if (progress >= 1) {
            clearInterval(ambientFadeTimer);
            ambientFadeTimer = null;
            if (callback) callback();
        }
    }, 20);
}

function stopAmbient(useFade = false) {
    clearInterval(ambientFadeTimer);
    ambientFadeTimer = null;
    const stop = () => {
        ambientPlayer.pause();
        ambientPlayer.currentTime = 0;
        ambientPath = null;
        ambientGain = 0;
        ambientPlayer.volume = 0;
    };
    if (useFade && !ambientPlayer.paused) fadeAmbient(0, stop);
    else stop();
}

function playAmbient(filePath, loop = true) {
    if (!filePath) {
        stopAmbient(true);
        return;
    }
    if (ambientPath === filePath && !ambientPlayer.paused) {
        ambientPlayer.loop = loop;
        fadeAmbient(1);
        return;
    }
    stopAmbient();
    ambientPath = filePath;
    ambientPlayer.src = filePath;
    ambientPlayer.loop = loop;
    ambientPlayer.play().catch(error => {
        console.warn("環境音を再生できませんでした。", error);
    });
    fadeAmbient(1);
}

/* ========================================
   文字送り音再生システム
======================================== */

const textSePlayer =
    document.getElementById("novel-text-se");

textSePlayer.src = "se/text.mp3";

textSePlayer.preload = "auto";

/* 文字送り音再生 */

function playTextSe() {

    if (seVolume === 0) {

        return;

    }

  textSePlayer.volume = Math.min(1, seVolume * 2);

    textSePlayer.currentTime = 0;

    textSePlayer.play().catch(() => {});

}

/* 文字送り音停止 */

function stopTextSe() {

    textSePlayer.pause();

    textSePlayer.currentTime = 0;

}


/* ========================================
   HTML要素の取得
======================================== */

const novelGame =
    document.getElementById("novel-game");

const episodeTitle =
    document.getElementById("episode-title");

const speakerName =
    document.getElementById("speaker-name");

const dialogueBox =
    document.getElementById("dialogue-box");

const dialogueText =
    document.getElementById("dialogue-text");

const nextIndicator =
    document.getElementById("next-indicator");

const startScreen =
    document.getElementById("novel-start-screen");

const startEpisodeTitle =
    document.getElementById("start-episode-title");

const startButton =
    document.getElementById("start-button");

const endScreen =
    document.getElementById("novel-end-screen");

const replayButton =
    document.getElementById("replay-button");

    /* LOG関連のHTML要素 */

const logButton =
    document.getElementById("log-button");

const autoButton =
    document.getElementById("auto-button");

const skipButton =
    document.getElementById("skip-button");

const logPanel =
    document.getElementById("novel-log-panel");

const closeLogButton =
    document.getElementById("close-log-button");

const logContent =
    document.getElementById("novel-log-content");

    /* SETTINGS関連のHTML要素 */

const settingsButton =
    document.getElementById("settings-button");

const fullscreenButton =
    document.getElementById("fullscreen-button");    

const settingsPanel =
    document.getElementById("novel-settings-panel");

const closeSettingsButton =
    document.getElementById("close-settings-button");

const bgmVolumeSlider =
    document.getElementById("bgm-volume");

const seVolumeSlider =
    document.getElementById("se-volume");

const textSpeedSlider =
    document.getElementById("text-speed");

/* ========================================
   ゲーム進行状態
======================================== */

let currentIndex = 0;

let isTyping = false;
let isLoadingDialogue = false;

let typingTimer = null;

let currentText = "";

let currentCharacters = [];

let displayedLength = 0;

let textSpeed = 40;

let gameState = "start";

/* 会話履歴 */

/* ========================================
   会話履歴の表示
======================================== */

function renderDialogueHistory() {

    logContent.replaceChildren();

    dialogueHistory.forEach(item => {

        const entry = document.createElement("div");
        entry.className = "novel-log-entry";

        const name = document.createElement("div");
        name.className = "novel-log-speaker";
        name.textContent = item.speaker;
        name.style.color = item.color;

        const text = document.createElement("div");
        text.className = "novel-log-text";
        text.textContent = item.text;

        entry.append(name, text);

        logContent.appendChild(entry);

    });

}

let dialogueHistory = [];

/* AUTO自動進行 */

let isAutoMode = false;

let autoTimer = null;

let autoDelay = 2000;

/* SKIP高速進行 */

let isSkipMode = false;

let skipTimer = null;

let skipDelay = 1000;

/* ========================================
   SKIPタイマー停止
======================================== */

function stopSkipTimer() {

    if (skipTimer !== null) {

        clearTimeout(skipTimer);

        skipTimer = null;

    }

}

/* ========================================
   SKIPタイマー開始
======================================== */

function startSkipTimer() {

    stopSkipTimer();

    if (
        !isSkipMode ||
        gameState !== "playing" ||
        isTyping ||
        logPanel.open ||
        settingsPanel.open
    ) {

        return;

    }

    skipTimer = setTimeout(() => {

        skipTimer = null;

        if (
            isSkipMode &&
            gameState === "playing" &&
            !isTyping &&
            !logPanel.open &&
            !settingsPanel.open
        ) {

            nextDialogue();

        }

    }, skipDelay);

}

/* ========================================
   AUTOタイマー停止
======================================== */

function stopAutoTimer() {

    if (autoTimer !== null) {

        clearTimeout(autoTimer);

        autoTimer = null;

    }

}

/* ========================================
   AUTOタイマー開始
======================================== */

function startAutoTimer() {

    stopAutoTimer();

    if (
        !isAutoMode ||
        gameState !== "playing" ||
        isTyping ||
        logPanel.open ||
        settingsPanel.open
    ) {

        return;

    }

    autoTimer = setTimeout(() => {

        autoTimer = null;

        if (
            isAutoMode &&
            gameState === "playing" &&
            !isTyping &&
            !logPanel.open &&
            !settingsPanel.open
        ) {

            nextDialogue();

        }

    }, autoDelay);

}

/* ========================================
   文字送り停止
======================================== */

function stopTyping() {

    if (typingTimer !== null) {

        clearTimeout(typingTimer);

        typingTimer = null;

    }

    stopTextSe();

    isTyping = false;

}

/* ========================================
   セリフ全文表示
======================================== */

function showFullText() {

    stopTyping();

    dialogueText.textContent = currentText;

    displayedLength = currentCharacters.length;

    nextIndicator.hidden = false;

    /* AUTOタイマー開始 */

    startAutoTimer();

        /* SKIPタイマー開始 */

    startSkipTimer();

}

/* ========================================
   一文字ずつ表示
======================================== */

function typeNextCharacter() {

    if (gameState !== "playing") {

        stopTyping();

        return;

    }

    if (displayedLength >= currentCharacters.length) {

        showFullText();

        return;

    }

    displayedLength++;

        /* 文字送り音 */

    if (displayedLength % 3 === 1) {

        playTextSe();

    }

    dialogueText.textContent =
        currentCharacters
            .slice(0, displayedLength)
            .join("");

    if (displayedLength >= currentCharacters.length) {

        showFullText();

        return;

    }

    typingTimer = setTimeout(
        typeNextCharacter,
        textSpeed
    );

}

/* ========================================
   セリフ表示
======================================== */

async function showDialogue() {

    stopTyping();

    stopAutoTimer();

    stopSkipTimer();

    if (currentIndex >= episode.scenario.length) {

        finishEpisode();

        return;

    }

    const line = episode.scenario[currentIndex];

        /* スマートフォン用固定キャラクターの指定 */

    if (currentIndex === 0) {
        mobileFixedCharacter = null;
    }

    if (Object.hasOwn(line, "mobileFixedCharacter")) {
        mobileFixedCharacter = line.mobileFixedCharacter;
    }

    /* 環境音再生・切替・停止 */
    if (Object.hasOwn(line, "ambient")) {
        playAmbient(line.ambient, line.ambientLoop !== false);
    }

        /* BGM再生・切替・停止 */

    if (Object.hasOwn(line, "bgm")) {

        playBgm(line.bgm);

    }

        /* 効果音再生 */

    if (line.se) {

        playSe(line.se);

    }

        /* 背景切替 */

    if (line.background) {

        changeBackground(line.background);

    }

    const character =
        characters[line.speaker] || characters.narrator;
            /* 全キャラクター退場 */

    if (line.clearCharacters) {

    const nextPositions = new Set(
        (line.showCharacters || []).map(data => data.position)
    );

    ["left", "center", "right"].forEach(position => {

        if (!nextPositions.has(position)) {
            hideCharacter(position);
        }

    });

}

    /* キャラクター退場 */

    if (line.hideCharacters) {

        line.hideCharacters.forEach(position => {

            hideCharacter(position);

        });

    }

    /* キャラクター登場・表情変更 */

         if (line.showCharacters) {

        isLoadingDialogue = true;

        await Promise.all(
            line.showCharacters.map(data => {

                return showCharacter(
                    data.position,
                    data.character,
                    data.image || getCharacterImage(
                        data.character,
                        data.costume,
                        data.expression
                    )
                );

            })
        );

    }

    isLoadingDialogue = false;

    /* 話者の強調表示 */

    /* 登場キャラクターの人数を判定 */

    const visibleCharacterCount =
        Object.values(characterPositions)
            .filter(character => character !== null)
            .length;

    novelGame.dataset.characterCount =
        String(visibleCharacterCount);

    /* スマートフォン用キャラクター自動配置 */

       const visiblePositions = Object.keys(characterPositions)
        .filter(position => characterPositions[position] !== null);

    /* スマートフォン用の表示人数制限 */

    if (visiblePositions.length > 2) {

        const fixedPosition = visiblePositions.find(
            position =>
                characterPositions[position] === mobileFixedCharacter
        );

        const speakerPosition = visiblePositions.find(
            position =>
                characterPositions[position] === line.speaker
        );

        const selectedPositions = [...new Set([
            fixedPosition,
            speakerPosition,
            ...visiblePositions
        ].filter(Boolean))].slice(0, 2);

        visiblePositions.splice(
            0,
            visiblePositions.length,
            ...visiblePositions.filter(
                position => selectedPositions.includes(position)
            )
        );
    }

    Object.keys(characterPositions).forEach(position => {

        const slot = document.getElementById(
            `character-${position}`
        );

        if (!slot) return;

        delete slot.dataset.mobilePosition;

        const index = visiblePositions.indexOf(position);

                if (index === -1) {
            slot.dataset.mobilePosition = "hidden";
            return;
        }

        const layouts = {
            1: ["center"],
            2: ["left", "right"],
            3: ["left", "center", "right"]
        };

        slot.dataset.mobilePosition =
            layouts[visiblePositions.length][index];

    });

    highlightSpeaker(line.speaker);

    /* 話者名 */

    speakerName.textContent = character.name;

    /* メンバーカラー */

    novelGame.style.setProperty(
        "--speaker-color",
        character.color
    );

    /* 名前欄の文字色 */

    const lightColors = [
        "#33cc88",
        "#ffdd33",
        "#ffffff",
        "#999999"
    ];

    const isLightColor =
        lightColors.includes(character.color);

    speakerName.style.color =
    isLightColor ? "#000000" : "#ffffff";

speakerName.style.textShadow =
    isLightColor ? "none" : "0 1px 4px #000000";

if (line.speaker === "ggirls_five") {

    speakerName.style.background =
        "linear-gradient(90deg, #ff3333, #3366ff, #33cc88, #ffdd33, #999999)";

    speakerName.style.color = "#ffffff";

    speakerName.style.textShadow =
        "0 1px 4px #000000";

} else {

    speakerName.style.background = "";

}

    /* セリフ初期化 */

    currentText = line.text;

    /* 会話履歴に記録 */

    if (!dialogueHistory.some(item => item.index === currentIndex)) {

        dialogueHistory.push({
            index: currentIndex,
            speaker: character.name,
            color: character.color,
            text: currentText
        });

    }

    currentCharacters = Array.from(currentText);

    displayedLength = 0;

    dialogueText.textContent = "";

    dialogueBox.scrollTop = 0;

    nextIndicator.hidden = true;

    isTyping = true;

    /* SKIP中は即時全文表示 */

    if (isSkipMode) {

        showFullText();

        return;

    }

    /* アニメーション軽減設定 */

    if (
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches
    ) {

        showFullText();

        return;

    }

    /* 文字送り開始 */

    typeNextCharacter();

}

/* ========================================
   次のセリフへ進む
======================================== */

function nextDialogue() {

            if (
        gameState !== "playing" ||
        logPanel.open ||
        settingsPanel.open ||
        isLoadingDialogue
    ) {

        return;

    }

    /* 文字送り中は全文表示 */

    if (isTyping) {

        showFullText();

        return;

    }

    /* 次のセリフへ */

    currentIndex++;

    showDialogue();

}

/* ========================================
   エピソード開始
======================================== */

function startEpisode() {

        /* 会話履歴をリセット */

    dialogueHistory = [];

    stopTyping();
    
    clearCharacters();

    stopBgm(); 

    stopSe();
    stopAmbient();

    currentIndex = 0;

    gameState = "playing";

    startScreen.hidden = true;

    endScreen.hidden = true;

    episodeTitle.textContent = episode.title;

    showDialogue();

}

/* ========================================
   エピソード終了
======================================== */

function finishEpisode() {

        /* AUTO解除 */

    stopAutoTimer();

    isAutoMode = false;

    autoButton.classList.remove("active");

    autoButton.setAttribute("aria-pressed", "false");

        /* SKIP解除 */

    stopSkipTimer();

    isSkipMode = false;

    skipButton.classList.remove("active");

    skipButton.setAttribute("aria-pressed", "false");

    stopTyping();

    stopBgm(true);
    stopSe();
    stopAmbient(true);

    gameState = "finished";

const relatedStoryLink =
    document.getElementById("related-story-link");

if (episode.relatedStoryUrl) {
    relatedStoryLink.href = episode.relatedStoryUrl;
    relatedStoryLink.hidden = false;
} else {
    relatedStoryLink.removeAttribute("href");
    relatedStoryLink.hidden = true;
}

    endScreen.hidden = false;

    nextIndicator.hidden = true;

}

/* ========================================
   操作イベント
======================================== */

/* 会話ウィンドウをクリック・タップ */

dialogueBox.addEventListener("click", () => {

    nextDialogue();

});

/* キーボード操作 */

document.addEventListener("keydown", (event) => {

    if (gameState !== "playing") {

        return;

    }

    if (event.repeat || event.defaultPrevented) {

        return;

    }

    if (
        event.target.closest(
            "button, a, input, textarea, select, dialog"
        )
    ) {

        return;

    }

    if (
        event.code === "Space" ||
        event.code === "Enter" ||
        event.code === "ArrowRight"
    ) {

        event.preventDefault();

        nextDialogue();

    }

});

/* SKIPボタン */

skipButton.addEventListener("click", () => {

    if (gameState !== "playing") {

        return;

    }

    isSkipMode = !isSkipMode;

    skipButton.classList.toggle("active", isSkipMode);

    skipButton.setAttribute("aria-pressed", String(isSkipMode));

    if (isSkipMode) {

        isAutoMode = false;

        stopAutoTimer();

        autoButton.classList.remove("active");

        autoButton.setAttribute("aria-pressed", "false");

        if (isTyping) {

            showFullText();

        } else {

            startSkipTimer();

        }

    } else {

        stopSkipTimer();

    }

    skipButton.blur();

});

/* AUTOボタン */

autoButton.addEventListener("click", () => {

    if (gameState !== "playing") {

        return;

    }

    isAutoMode = !isAutoMode;

    autoButton.classList.toggle("active", isAutoMode);

    autoButton.setAttribute("aria-pressed", String(isAutoMode));



    if (isAutoMode) {

        isSkipMode = false;

        stopSkipTimer();

        skipButton.classList.remove("active");

        skipButton.setAttribute("aria-pressed", "false");
        startAutoTimer();

    } else {

        stopAutoTimer();

    }

    autoButton.blur();

});

/* LOGボタン */

logButton.addEventListener("click", () => {

    if (gameState !== "playing" || logPanel.open) {

        return;

    }

    stopAutoTimer();

    stopSkipTimer(); 

    renderDialogueHistory();

    logPanel.showModal();

    logContent.scrollTop = logContent.scrollHeight;

});

/* LOGを閉じる */

closeLogButton.addEventListener("click", () => {

    logPanel.close();

});

/* LOG終了後のAUTO・SKIP再開 */

logPanel.addEventListener("close", () => {

    startAutoTimer();

    startSkipTimer();

});

/* SETTINGSボタン */

settingsButton.addEventListener("click", () => {

    if (gameState !== "playing" || settingsPanel.open) {

        return;

    }

    stopAutoTimer();

    stopSkipTimer();

    settingsPanel.showModal();

});

/* SETTINGSを閉じる */

closeSettingsButton.addEventListener("click", () => {

    settingsPanel.close();

});

/* SETTINGS終了後のAUTO・SKIP再開 */

settingsPanel.addEventListener("close", () => {

    startAutoTimer();

    startSkipTimer();

});

/* BGM音量スライダー */

bgmVolumeSlider.addEventListener("input", () => {

    setBgmVolume(
        Number(bgmVolumeSlider.value) / 100
    );

});

/* SE音量スライダー */

seVolumeSlider.addEventListener("input", () => {

    setSeVolume(
        Number(seVolumeSlider.value) / 100
    );

    textSePlayer.volume = Math.min(1, seVolume * 2);

});

/* SETTINGS保存機能 */

function saveSettings() {

    const settings = {
        bgmVolume: Number(bgmVolumeSlider.value),
        seVolume: Number(seVolumeSlider.value),
        textSpeed: Number(textSpeedSlider.value)
    };

    try {

        localStorage.setItem(
            "heroinez-novel-settings",
            JSON.stringify(settings)
        );

    } catch (error) {

        console.warn("設定を保存できませんでした。", error);

    }

}

/* SETTINGS自動保存 */

bgmVolumeSlider.addEventListener("input", saveSettings);

seVolumeSlider.addEventListener("input", saveSettings);

textSpeedSlider.addEventListener("input", saveSettings);

/* SETTINGS復元機能 */

function loadSettings() {

    try {

        const savedSettings = localStorage.getItem(
            "heroinez-novel-settings"
        );

        if (!savedSettings) {

            return;

        }

        const settings = JSON.parse(savedSettings);

        bgmVolumeSlider.value = settings.bgmVolume ?? 10;

        seVolumeSlider.value = settings.seVolume ?? 50;

        textSpeedSlider.value = settings.textSpeed ?? 3;

        setBgmVolume(
            Number(bgmVolumeSlider.value) / 100
        );

        setSeVolume(
            Number(seVolumeSlider.value) / 100
        );

        textSePlayer.volume = Math.min(1, seVolume * 2);

        textSpeed = textSpeedValues[
            Number(textSpeedSlider.value)
        ];

    } catch (error) {

        console.warn("設定を復元できませんでした。", error);

    }

}

/* FULLSCREEN非対応端末ではボタンを非表示 */

if (
    !document.fullscreenEnabled ||
    typeof novelGame.requestFullscreen !== "function"
) {
    fullscreenButton.style.display = "none";
}

/* FULLSCREENボタン */

fullscreenButton.addEventListener("click", async () => {

    try {

        if (document.fullscreenElement) {

            await document.exitFullscreen();

        } else if (novelGame.requestFullscreen) {

            await novelGame.requestFullscreen();

        } else {

            alert("このブラウザは全画面表示に対応していません。");

        }

    } catch (error) {

        console.warn("全画面表示を切り替えられませんでした。", error);

    }

    fullscreenButton.blur();

});

/* FULLSCREENアイコン切り替え */

document.addEventListener("fullscreenchange", () => {

    const isFullscreen = document.fullscreenElement === novelGame;

    const icon = fullscreenButton.querySelector("i");

    icon.classList.toggle("fa-expand", !isFullscreen);

    icon.classList.toggle("fa-compress", isFullscreen);

    fullscreenButton.setAttribute(
        "aria-label",
        isFullscreen ? "全画面表示を解除" : "全画面表示"
    );

});

/* STARTボタン */

/* 文字送り速度スライダー */

const textSpeedValues = {
    1: 100,
    2: 70,
    3: 40,
    4: 20,
    5: 10
};

textSpeedSlider.addEventListener("input", () => {

    textSpeed = textSpeedValues[
        Number(textSpeedSlider.value)
    ];

});

startButton.addEventListener("click", () => {

    startEpisode();

    startButton.blur();

});

/* REPLAYボタン */

replayButton.addEventListener("click", () => {

    startEpisode();

    replayButton.blur();

});

/* ========================================
   初期画面
======================================== */

/* 画像プリロード機能 */

const preloadedImages = new Map();

function preloadEpisodeImages() {

    const imagePaths = new Set();

    episode.scenario.forEach(line => {

                if (line.background && backgrounds[line.background]?.image) {

            imagePaths.add(backgrounds[line.background].image);

        }

        if (Array.isArray(line.showCharacters)) {

            line.showCharacters.forEach(data => {

                const imagePath = data.image || getCharacterImage(
                    data.character,
                    data.costume,
                    data.expression
                );

                imagePaths.add(imagePath);

            });

        }

    });

       startButton.disabled = true;
    startButton.textContent = "LOADING...";

    const loadingTasks = Array.from(imagePaths).map(path => {

        return new Promise(resolve => {

            const image = new Image();

            image.onload = resolve;
            image.onerror = resolve;

            preloadedImages.set(path, image);

            image.src = path;

        });

    });

    Promise.race([

        Promise.all(loadingTasks),

        new Promise(resolve => setTimeout(resolve, 15000))

    ]).then(() => {

        startButton.disabled = false;
        startButton.textContent = "START";

    });

}

function initializeGame() {

    gameState = "start";

    episodeTitle.textContent = episode.title;

    startEpisodeTitle.textContent = episode.title;

    startScreen.hidden = false;

    endScreen.hidden = true;

    nextIndicator.hidden = true;

}

loadSettings();

initializeGame();

preloadEpisodeImages();



