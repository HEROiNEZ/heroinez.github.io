const episode = {

    id: "000",

    title: "10年分の感謝を",

    relatedStoryUrl: "",

    scenario: [

        /* =========================
           オープニング
        ========================= */

        {
            speaker: "narrator",
            background: "ggirls_lastlive_stage",
            ambient: "se/crowd_waiting.mp3",
            clearCharacters: true,
            text: "2024年8月31日。"
        },

        {
            speaker: "narrator",
            text: "G-GIRLS’ LAST LIVE\n「FOREVER MEMORIES ~We Are G-GIRLS’!!!!!!~」\nグランドフィナーレ公演 @TOKYO DOME"
        },

        {
            speaker: "narrator",
            text: "10年間の活動を支え、これまで応援してくれたファンに最大限の感謝を込めて開催した、自身初にして最後の47都道府県ライブ。"
        },

        {
            speaker: "narrator",
            text: "そして、今日が正真正銘、最後の日。"
        },

        {
            speaker: "narrator",
            text: "観客席には、伝説の終幕を見届けようと、天文学的な倍率を乗り越えてやってきたファンたちが集結していた。"
        },

        {
            speaker: "narrator",
            text: "開演を待ちわびる観客の歓声が、ステージ裏にまで響き渡る。"
        },

        /* =========================
           舞台裏
        ========================= */

        {
            speaker: "narrator",
            background: "ggirls_lastlive_backstage",
            ambient: null,
            bgm: "bgm/ggirls_lastlive.mp3",
            text: "そのステージ裏では、最後のライブ衣装に身を包んだ6人が顔を合わせていた。"
        },

        {
            speaker: "akane",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "akane",
                    position: "left",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/akane/lastlive_normal.webp"
                }
            ],
            text: "いよいよだね。"
        },

        {
            speaker: "miyabi",
            showCharacters: [
                {
                    character: "miyabi",
                    position: "right",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/miyabi/lastlive_normal.webp"
                }
            ],
            text: "ええ。"
        },

        {
            speaker: "marina",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "marina",
                    position: "left",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/marina/lastlive_normal.webp"
                }
            ],
            text: "10年……。長いようで、あっという間でしたね。"
        },

        {
            speaker: "rinka",
            showCharacters: [
                {
                    character: "rinka",
                    position: "right",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/rinka/lastlive_normal.webp"
                }
            ],
            text: "最高に楽しかったね～。"
        },

        {
            speaker: "mashiro",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/mashiro/lastlive_normal.webp"
                }
            ],
            text: "そうですね。"
        },

        {
            speaker: "mashiro",
            text: "……皆さん。"
        },

        {
            speaker: "mashiro",
            text: "少しだけ、お時間をいただいてもよろしいですか？"
        },

        /* =========================
           舞白からの感謝
        ========================= */

        {
            speaker: "narrator",
            text: "舞白は、5人の顔を一人ずつ見つめた。"
        },

              {
            speaker: "mashiro",
            mobileFixedCharacter: "mashiro",
            showCharacters: [ 
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "joy",
                    image: "characters/mashiro/lastlive_joy.webp"
                }
            ],
            text: "あの日、私の声掛けに賛同してくれて、仲間になってくれて、本当にありがとうございました。"
        },

        {
            speaker: "manami",
            showCharacters: [
                {
                    character: "manami",
                    position: "right",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/manami/lastlive_normal.webp"
                }
            ],
            text: "どうしたの、急に。"
        },

        {
            speaker: "mashiro",
            showCharacters: [
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "sad",
                    image: "characters/mashiro/lastlive_sad.webp"
                }
            ],
            text: "きっと……ライブが終わる頃には、涙で何も言えなくなっていると思いまして……。"
        },

        {
            speaker: "akane",
            showCharacters: [
                {
                    character: "akane",
                    position: "left",
                    costume: "lastlive",
                    expression: "happy",
                    image: "characters/akane/lastlive_happy.webp"
                }
            ],
            text: "ふふっ、確かに。"
        },

        /* =========================
           仲間たちからの感謝
        ========================= */

        {
            speaker: "miyabi",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "miyabi",
                    position: "left",
                    costume: "lastlive",
                    expression: "joy",
                    image: "characters/miyabi/lastlive_joy.webp"
                },
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/mashiro/lastlive_normal.webp"
                }
            ],
            text: "私も、舞白がアイドルになって音楽を作ってほしいと言ってくださったから、自分の音を世界に届けることができました。"
        },

        {
            speaker: "marina",
            showCharacters: [
                {
                    character: "marina",
                    position: "right",
                    costume: "lastlive",
                    expression: "joy",
                    image: "characters/marina/lastlive_joy.webp"
                }
            ],
            text: "私もそう。舞白や朱音が背中を押してくれたから、自分に自信を持てた。"
        },

        {
            speaker: "marina",
            text: "活動していく中で、言葉の大切さを心から学びました。"
        },

        {
            speaker: "rinka",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "rinka",
                    position: "left",
                    costume: "lastlive",
                    expression: "happy",
                    image: "characters/rinka/lastlive_happy.webp"
                },
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/mashiro/lastlive_normal.webp"
                }
            ],
            text: "舞白～、みんな～。"
        },

        {
            speaker: "rinka",
            text: "歌が好きな私を、最高の舞台へ連れていってくれてありがとう～。"
        },

        {
            speaker: "manami",
            showCharacters: [
                {
                    character: "manami",
                    position: "right",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/manami/lastlive_normal.webp"
                }
            ],
            text: "私なんか、加入したばかりの頃は世間からも色々言われたけど、舞白やみんなが受け入れてくれたから、今日まで走ってこれた。"
        },

        {
            speaker: "manami",
            showCharacters: [
                {
                    character: "manami",
                    position: "right",
                    costume: "lastlive",
                    expression: "joy",
                    image: "characters/manami/lastlive_joy.webp"
                }
            ],
            text: "感謝してもしきれないよ。"
        },

        /* =========================
           朱音の言葉
        ========================= */

        {
            speaker: "narrator",
            clearCharacters: true,
            showCharacters: [
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "sad",
                    image: "characters/mashiro/lastlive_sad.webp"
                }
            ],
            text: "舞白の瞳に、うっすらと涙が浮かぶ。"
        },

        {
            speaker: "narrator",
            showCharacters: [
                {
                    character: "akane",
                    position: "left",
                    costume: "lastlive",
                    expression: "happy",
                    image: "characters/akane/lastlive_happy.webp"
                }
            ],
            text: "そんな舞白を見ながら、朱音は優しく微笑んだ。"
        },

        {
            speaker: "akane",
            text: "そうそう。あの日、舞白が私たちの人生を変えてくれたんだよ。"
        },

        {
            speaker: "akane",
            text: "そして、今日見に来てくれてるファンの人たちも同じ。"
        },

        {
            speaker: "akane",
            text: "私たち、みんなの人生変えちゃったんだ。"
        },

        {
            speaker: "akane",
            showCharacters: [
                {
                    character: "akane",
                    position: "left",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/akane/lastlive_normal.webp"
                }
            ],
            text: "だから、めいっぱい感謝を伝えに行こ？"
        },

        {
            speaker: "mashiro",
            text: "……ええ。"
        },

        /* =========================
           最後の舞台へ
        ========================= */

        {
            speaker: "narrator",
            showCharacters: [
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "joy",
                    image: "characters/mashiro/lastlive_joy.webp"
                }
            ],
            text: "舞白はそっと目元を拭い、笑顔を見せた。"
        },

               {
            speaker: "narrator",
            mobileFixedCharacter: null,
            clearCharacters: true,
            bgm: null,
            ambient: "se/crowd_waiting.mp3",
            text: "ステージの向こうから、6人を待つファンたちの歓声が聞こえる。"
        },

        {
            speaker: "narrator",
            text: "10年間、何度も聞いてきたその歓声。"
        },

        {
            speaker: "narrator",
            text: "その歓声に応えるのも、今日が最後だった。"
        },

        {
            speaker: "mashiro",
            showCharacters: [
                {
                    character: "mashiro",
                    position: "center",
                    costume: "lastlive",
                    expression: "normal",
                    image: "characters/mashiro/lastlive_normal.webp"
                }
            ],
            text: "さあ、行きましょうか。"
        },

        {
            speaker: "mashiro",
            text: "最後の舞台へ。"
        },

        {
            speaker: "ggirls_five",
            clearCharacters: true,
            text: "うん！"
        },

        /* =========================
           エンディング
        ========================= */

                {
            speaker: "narrator",
            background: "ggirls_lastlive_opening",
            ambient: "se/crowd_cheering.mp3",
            ambientLoop: false,
            se: "se/stage_opening.mp3",
            clearCharacters: true,
            text: "6人は、東京ドームの舞台へ上がった。"
        }

    ]

};



