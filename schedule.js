/* ==========================================
   HERO!NE-Z PROJECT
   SCHEDULE DATA

   更新用データ
========================================== */

// カクヨムリンク
// 作品ページURL確定後に変更

const novelURL =
    "https://kakuyomu.jp/users/HEROiNEZ";


// 毎週日曜日の定期連載設定

const weeklyNovel = {

    startDate: "2027-01-10",

    title: "最新話公開予定",

    // 休載日を追加する場所

    excludedDates: [
    ]

};


// 現実世界の公開スケジュール

const realEvents = [

    {
        date: "2027-01-08",
        category: "WEBSITE",
        title: "公式サイト正式公開"
    }

];


// 解禁済みキャラクターの誕生日
// 毎年自動的に反映

const birthdays = [

    // HERO!NE-Z

    {
        date: "08-01",
        name: "赤羽舞歌",
        group: "HERO!NE-Z",
        color: "#ff3333",
        link: "maika.html"
    },

    {
        date: "10-05",
        name: "青柳七海",
        group: "HERO!NE-Z",
        color: "#3366ff",
        link: "nanami.html"
    },

    {
        date: "05-24",
        name: "緑谷果音",
        group: "HERO!NE-Z",
        color: "#33cc88",
        link: "kanon.html"
    },

    {
        date: "11-03",
        name: "黄瀬知春",
        group: "HERO!NE-Z",
        color: "#ffdd33",
        link: "chiharu.html"
    },

    {
        date: "04-22",
        name: "白樺美緒",
        group: "HERO!NE-Z",
        color: "#ffffff",
        link: "mio.html"
    },

    {
        date: "01-22",
        name: "黒澤悠月",
        group: "HERO!NE-Z",
        color: "#999999",
        link: "yuzuki.html"
    }

       // G-GIRLS'

    ,{
        date: "08-16",
        name: "炎摩朱音",
        group: "G-GIRLS'",
        color: "#ff3333",
        link: "akane.html"
    },

    {
        date: "10-07",
        name: "水野雅姫",
        group: "G-GIRLS'",
        color: "#3366ff",
        link: "miyabi.html"
    },

    {
        date: "03-20",
        name: "武智丸莉菜",
        group: "G-GIRLS'",
        color: "#33cc88",
        link: "marina.html"
    },

    {
        date: "06-21",
        name: "千速燐華",
        group: "G-GIRLS'",
        color: "#ffdd33",
        link: "rinka.html"
    },

    {
        date: "12-24",
        name: "聖園舞白",
        group: "G-GIRLS'",
        color: "#ffffff",
        link: "mashiro.html"
    },

    {
        date: "01-13",
        name: "黒瀧真奈美",
        group: "G-GIRLS'",
        color: "#999999",
        link: "manami.html"
    }

];


// 物語世界の現在地
// 最新話公開時に更新

const storyState = {

    year: 2025,

    month: 1,

    chapter: "PROLOGUE",

    statusTitle: "次世代への始まり",

    statusText:
        "伝説のアイドルグループ「G-GIRLS'」の活動終了から数ヶ月。新たな時代を担うアイドルを生み出すべく、オーディションプロジェクト「PROJECT:VOLCANO」の開催が発表された。",

    episodeTitle:
        "第0話「G-GIRLS'」",

    episodeDescription:
        "G-GIRLS'の結成から、次世代のアイドルを生み出すオーディションの開催発表までを描いた前日譚。"

};


// 物語世界の活動年表

const storyTimeline = [

    {
        date: "2014年 春",
        category: "GROUP",
        title: "G-GIRLS' 結成"
    },

    {
        date: "2024年 夏",
        category: "GROUP",
        title: "G-GIRLS' 活動終了"
    },

    {
        date: "2025年1月",
        category: "PROJECT",
        title: "PROJECT:VOLCANO 開催発表"
    }

];


/* ==========================================
   以下はシステム処理
   通常の更新では変更不要
========================================== */

(() => {

    const page = document.querySelector(".schedule-page");

    if (!page) return;

    const $ = id => document.getElementById(id);

    const pad = number =>
        String(number).padStart(2, "0");

    const weekdays = [
        "SUNDAY",
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY"
    ];

    const months = [
        "JANUARY",
        "FEBRUARY",
        "MARCH",
        "APRIL",
        "MAY",
        "JUNE",
        "JULY",
        "AUGUST",
        "SEPTEMBER",
        "OCTOBER",
        "NOVEMBER",
        "DECEMBER"
    ];

    function dateKey(year, month, day) {

        return `${year}-${pad(month)}-${pad(day)}`;

    }


    // 日本時間の取得

    function getJapanDate() {

        const parts = new Intl.DateTimeFormat("en-US", {

            timeZone: "Asia/Tokyo",
            year: "numeric",
            month: "2-digit",
            day: "2-digit"

        }).formatToParts(new Date());

        const get = type =>
            Number(parts.find(p => p.type === type).value);

        return {

            year: get("year"),
            month: get("month"),
            day: get("day")

        };

    }

    let today = getJapanDate();

    let viewYear = today.year;
    let viewMonth = today.month;

    let selectedKey = dateKey(
        today.year,
        today.month,
        today.day
    );


    // 現在の日付

    function updateClock() {

        $("real-date").textContent =
            `${today.year}.${pad(today.month)}.${pad(today.day)}`;

        const weekday = new Date(Date.UTC(
            today.year,
            today.month - 1,
            today.day
        )).getUTCDay();

        $("real-weekday").textContent =
            weekdays[weekday];

    }


    // 指定日の予定を取得

    function getEvents(year, month, day) {

        const key = dateKey(year, month, day);

        const result = realEvents.filter(
            event => event.date === key
        );

        const weekday = new Date(
            Date.UTC(year, month - 1, day)
        ).getUTCDay();

        // 毎週日曜日の小説公開

        if (
            weekday === 0 &&
            key >= weeklyNovel.startDate &&
            !weeklyNovel.excludedDates.includes(key)
        ) {

            result.push({

                category: "NOVEL",
                title: weeklyNovel.title,
                link: novelURL

            });

        }

        // 誕生日

        birthdays.filter(
            member => member.date ===
                `${pad(month)}-${pad(day)}`
        ).forEach(member => {

            result.push({

                category: "BIRTHDAY",
                title: member.name + " 誕生日",
                group: member.group,
                color: member.color,
                link: member.link

            });

        });

        return result;

    }


    // カレンダー生成

    function renderCalendar() {

        $("calendar-month").textContent =
            `${viewYear}.${pad(viewMonth)}`;

        const grid = $("calendar-grid");

        grid.replaceChildren();

        const firstDay = new Date(
            Date.UTC(viewYear, viewMonth - 1, 1)
        ).getUTCDay();

        const lastDate = new Date(
            Date.UTC(viewYear, viewMonth, 0)
        ).getUTCDate();

        const todayKey = dateKey(
            today.year,
            today.month,
            today.day
        );

        for (let i = 0; i < firstDay; i++) {

            const empty = document.createElement("div");

            empty.className = "calendar-empty";

            grid.appendChild(empty);

        }

        for (let day = 1; day <= lastDate; day++) {

            const key = dateKey(
                viewYear, viewMonth, day
            );

            const events = getEvents(
                viewYear, viewMonth, day
            );

            const button = document.createElement("button");

            button.type = "button";

            button.className = "calendar-day";

            button.setAttribute(
                "aria-label",
                `${viewYear}年${viewMonth}月${day}日 予定${events.length}件`
            );

            button.setAttribute(
                "aria-pressed",
                String(key === selectedKey)
            );

            if (key === todayKey) {

                button.classList.add("is-today");

                button.setAttribute(
                    "aria-current", "date"
                );

            }

            if (key === selectedKey) {

                button.classList.add("is-selected");

            }

            const number = document.createElement("span");

            number.className = "calendar-day-number";

            number.textContent = day;

            button.appendChild(number);

            const marks = document.createElement("span");

            marks.className = "calendar-marks";

            marks.setAttribute("aria-hidden", "true");

            if (events.some(e => e.category === "NOVEL")) {

                marks.innerHTML +=
                    '<span class="legend-novel">●</span>';

            }

            if (events.some(e => e.category === "BIRTHDAY")) {

                marks.innerHTML += "<span>🎂</span>";

            }

            if (events.some(e =>
                e.category !== "NOVEL" &&
                e.category !== "BIRTHDAY"
            )) {

                marks.innerHTML +=
                    '<span class="legend-event">●</span>';

            }

            button.appendChild(marks);

            button.addEventListener("click", () => {

                selectedKey = key;

                renderCalendar();

                renderEvents();

            });

            grid.appendChild(button);

        }

    }


    // 選択した日の詳細

    function renderEvents() {

        const [year, month, day] =
            selectedKey.split("-").map(Number);

        $("selected-date").textContent =
            `${year}.${pad(month)}.${pad(day)}`;

        const container = $("day-events");

        container.replaceChildren();

        const events = getEvents(year, month, day);

        if (!events.length) {

            const message = document.createElement("p");

            message.className = "schedule-note";

            message.textContent =
                "この日の予定はありません。";

            container.appendChild(message);

            return;

        }

        events.forEach(event => {

            const item = document.createElement("div");

            item.className = "schedule-event";

            item.style.setProperty(
                "--event-color",
                event.color ||
                (event.category === "NOVEL"
                    ? "#6699ff"
                    : "#33cc88")
            );

            const category = document.createElement("small");

            category.textContent = event.category;

            item.appendChild(category);

            const title = document.createElement("h3");

            title.textContent = event.title;

            item.appendChild(title);

            if (event.group) {

                const group = document.createElement("p");

                group.textContent = event.group;

                item.appendChild(group);

            }

            if (event.link) {

                const link = document.createElement("a");

                link.href = event.link;

                link.textContent =
                    event.category === "BIRTHDAY"
                    ? "PROFILE →"
                    : "READ MORE →";

                if (event.link.startsWith("https://")) {

                    link.target = "_blank";

                    link.rel = "noopener noreferrer";

                }

                item.appendChild(link);

            }

            container.appendChild(item);

        });

    }


    // 月の切り替え

    function changeMonth(amount) {

        const date = new Date(Date.UTC(
            viewYear,
            viewMonth - 1 + amount,
            1
        ));

        viewYear = date.getUTCFullYear();

        viewMonth = date.getUTCMonth() + 1;

        selectedKey = dateKey(viewYear, viewMonth, 1);

        renderCalendar();

        renderEvents();

    }

    $("prev-month").addEventListener(
        "click", () => changeMonth(-1)
    );

    $("next-month").addEventListener(
        "click", () => changeMonth(1)
    );

    $("calendar-today").addEventListener("click", () => {

        today = getJapanDate();

        viewYear = today.year;

        viewMonth = today.month;

        selectedKey = dateKey(
            today.year,
            today.month,
            today.day
        );

        updateClock();

        renderCalendar();

        renderEvents();

    });


    // 物語世界の表示

    $("story-current-year").textContent =
        storyState.year;

    $("story-current-month").textContent =
        months[storyState.month - 1];

    $("story-current-chapter").textContent =
        storyState.chapter;

    $("story-status-title").textContent =
        storyState.statusTitle;

    $("story-status-text").textContent =
        storyState.statusText;

    $("latest-episode-title").textContent =
        storyState.episodeTitle;

    $("latest-episode-description").textContent =
        storyState.episodeDescription;

    $("latest-episode-link").href = novelURL;


    // 活動年表

    storyTimeline.forEach((event, index) => {

        const item = document.createElement("div");

        item.className = "timeline-item";

        const date = document.createElement("p");

        date.className = "timeline-date";

        date.textContent = event.date;

        item.appendChild(date);

        const category = document.createElement("small");

        category.textContent = event.category;

        item.appendChild(category);

        const title = document.createElement("h3");

        title.textContent = event.title;

        item.appendChild(title);

        if (index === storyTimeline.length - 1) {

            const now = document.createElement("span");

            now.className = "timeline-now";

            now.textContent = "NOW";

            item.appendChild(now);

        }

        $("story-timeline").appendChild(item);

    });


    // タブ切り替え

    document.querySelectorAll(".schedule-tab")
        .forEach(tab => {

            tab.addEventListener("click", () => {

                document.querySelectorAll(".schedule-tab")
                    .forEach(button => {

                        const active = button === tab;

                        button.classList.toggle(
                            "active", active
                        );

                        button.setAttribute(
                            "aria-pressed", String(active)
                        );

                    });

                $("real-world").hidden =
                    tab.dataset.world !== "real";

                $("story-world").hidden =
                    tab.dataset.world !== "story";

            });

        });


    // 初期表示

    updateClock();

    renderCalendar();

    renderEvents();


    // 日付変更を自動検知

    setInterval(() => {

        const next = getJapanDate();

        const oldKey = dateKey(
            today.year, today.month, today.day
        );

        const newKey = dateKey(
            next.year, next.month, next.day
        );

        if (oldKey !== newKey) {

            const followToday = selectedKey === oldKey;

            today = next;

            if (followToday) {

                viewYear = today.year;

                viewMonth = today.month;

                selectedKey = newKey;

            }

            updateClock();

            renderCalendar();

            renderEvents();

        }

    }, 1000);

})();