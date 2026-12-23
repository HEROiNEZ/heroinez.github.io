/* ========================================
   HERO!NE-Z SIDE STORY
   エピソード読み込みシステム
======================================== */

"use strict";

/* 公開済みエピソード */

const availableEpisodes = {
    "000": "episodes/episode000.js"
};

/* URLからエピソード番号を取得 */

const params = new URLSearchParams(window.location.search);

const episodeId = params.get("episode");

/* JavaScriptファイル読み込み */

function loadScript(src) {

    return new Promise((resolve, reject) => {

        const script = document.createElement("script");

        script.src = src;

        script.onload = resolve;

        script.onerror = reject;

        document.body.appendChild(script);

    });

}

/* エピソード起動 */

async function loadEpisode() {

    if (!Object.hasOwn(availableEpisodes, episodeId)) {

        window.location.replace("../side-story.html");

        return;

    }

    try {

        await loadScript(availableEpisodes[episodeId]);

        await loadScript("novel.js");

    } catch (error) {

        console.error("エピソード読み込み失敗:", error);

        alert("エピソードを読み込めませんでした。");

        window.location.replace("../side-story.html");

    }

}

loadEpisode();